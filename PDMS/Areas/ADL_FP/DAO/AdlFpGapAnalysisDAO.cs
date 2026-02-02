using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_FP.DAO
{
    public class AdlFpGapAnalysisDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status;

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from p in db.VW_ProductInfo
                            join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            where (from a in db.FDInformProjectItemMsts select a.ProjectNo).Contains(p.ProjectNo)
                            && !(from a in db.AdlFpGapAnalysis select a.ProjectNo).Contains(p.ProjectNo)
                            && r.EmployeeID == empId
                            //orderby p.ProjectNo descending
                            select new
                            {
                                p.ProjectNo,
                                p.ApprovalDate,
                                p.GenericStrength,
                                p.DosageName,
                                p.TherapeuticName,
                                p.Department
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }

        public bool InsertAdlFpGapAnalysis(AdlFpGapAnalysi adlFpGapAnalysi, string formName, string deptName)
        {
            IUMode = "I";
            MaxCode = "";

            if (adlFpGapAnalysi != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlFpGapAnalysi.AnalysisBy = empId;
                        obj.AdlFpGapAnalysis.Add(adlFpGapAnalysi);
                        obj.SaveChanges();
                        MaxID = adlFpGapAnalysi.AdlGapAnalysisID.ToString();

                        _adt.InsertAudit("frmAdlFpGapAnalysis", "AdlFpGapAnalysis", IUMode, adlFpGapAnalysi.ProjectNo, adlFpGapAnalysi.AdlGapAnalysisID);

                        if (adlFpGapAnalysi.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlFpGapAnalysi.ProjectNo, "", formName, deptName, adlFpGapAnalysi.StartDate, adlFpGapAnalysi.EndDate, _status, adlFpGapAnalysi.AnalysisBy, adlFpGapAnalysi.AdlGapAnalysisID);

                        return true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                        return false;
                    }
                }
            }
            return false;
        }

        public bool UpdateAdlFpGapAnalysis(AdlFpGapAnalysi adlFpGapAnalysi, string formName, string deptName)
        {
            IUMode = "U";
            if (adlFpGapAnalysi != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlFpGapAnalysis.Attach(adlFpGapAnalysi);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlFpGapAnalysi.AnalysisBy = empId;
                        var entry = db.Entry(adlFpGapAnalysi);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = adlFpGapAnalysi.AdlGapAnalysisID.ToString();

                        _adt.InsertAudit("frmAdlFpGapAnalysis", "AdlFpGapAnalysis", IUMode, adlFpGapAnalysi.ProjectNo, adlFpGapAnalysi.AdlGapAnalysisID);
                        if (adlFpGapAnalysi.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlFpGapAnalysi.ProjectNo, "", formName, deptName, adlFpGapAnalysi.StartDate, adlFpGapAnalysi.EndDate, _status, adlFpGapAnalysi.AnalysisBy, adlFpGapAnalysi.AdlGapAnalysisID);

                        return true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return false;
        }

        public object GetAdlFpGapAnalysisList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var adlFpGapAnalysisList = (from a in db.AdlFpGapAnalysis
                                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                            join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                            where r.EmployeeID == empId
                                            select new
                                            {
                                                a.AdlGapAnalysisID,
                                                a.ProjectNo,
                                                b.GenericStrength,
                                                b.DosageForm,
                                                b.DosageName,
                                                b.Department,
                                                b.TherapeuticName,
                                                a.StartDate,
                                                a.EndDate,
                                                a.Remarks
                                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return adlFpGapAnalysisList;
            }
        }
    }
}