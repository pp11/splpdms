using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_RM.DAO
{
    public class AdlRMGapAnalysis : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public bool InsertAdlRMGapAnalysis(AdlRmGapAnalysi adlRmGapAnalysi, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (adlRmGapAnalysi != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlRmGapAnalysi.AnalysisBy = empId;
                        obj.AdlRmGapAnalysis.Add(adlRmGapAnalysi);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = adlRmGapAnalysi.AdlGapAnalysisID.ToString();

                        //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmAdlRMGapAnalysis", "AdlRmGapAnalysis", IUMode, adlRmGapAnalysi.ProjectNo, adlRmGapAnalysi.AdlGapAnalysisID);

                        var status = "";

                        if (adlRmGapAnalysi.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlRmGapAnalysi.ProjectNo, "", formName, deptName, adlRmGapAnalysi.StartDate, adlRmGapAnalysi.EndDate, status, empId, adlRmGapAnalysi.AdlGapAnalysisID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return isTrue;
        }

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                //var AllProjectList = (from a in db.VW_ProductProposal
                //                      join b in db.FDInformProjectItemMsts on a.ProjectNo equals b.ProjectNo
                //                      join c in db.TherapeuticInfoes on a.TherapeuticClass equals c.TherapeuticCode
                //                      join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                //                      where !(from d in db.AdlRmGapAnalysis select d.ProjectNo).Contains(a.ProjectNo)
                //                            && r.EmployeeID == empId
                //                      select new
                //                      {
                //                          a.ProjectNo,
                //                          a.GenericStrength,
                //                          a.DosageName,
                //                          a.TherapeuticName,
                //                          //a.ApprovalDate
                //                      }).Distinct().ToList();
                var list = (from a in db.FDInformProjectItemMsts
                            join b in db.VW_ProductProposal on a.ProjectNo equals b.ProjectNo
                            join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                            where !(from x in db.AdlRmGapAnalysis select x.ProjectNo).Contains(a.ProjectNo)
                                  && b.ProjectNo != null && r.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.TherapeuticName,
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                //var AllProjectList = (from p in db.ProductBriefs
                //                      join pa in db.ProjectApprovalMsts on p.ProjectNo equals pa.ProjectNo
                //                      join pm in db.ProposalMsts on pa.ProposalNo equals pm.ProposalNo
                //                      join d in db.DosageFormInfoes on pm.DosageForm equals d.DosageCode
                //                      join t in db.TherapeuticInfoes on pm.TherapeuticClass equals t.TherapeuticCode
                //                      where pa.ApprovalStatus == "Approved"

                //                      select new
                //                      {
                //                          p.ProjectNo,
                //                          pa.ApprovalDate,
                //                          pm.GenericStrength,
                //                          pm.DosageForm,
                //                          d.DosageName,
                //                          t.TherapeuticName
                //                      }).ToList();

                return list;
            }
        }

        public bool UpdateAdlRMGapAnalysis(AdlRmGapAnalysi adlRmGapAnalysi, string formName, string deptName)
        {
            IUMode = "U";
            if (adlRmGapAnalysi != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlRmGapAnalysis.Attach(adlRmGapAnalysi);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        adlRmGapAnalysi.AnalysisBy = empID;
                        var entry = db.Entry(adlRmGapAnalysi);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = adlRmGapAnalysi.AdlGapAnalysisID.ToString();

                        _adt.InsertAudit("frmAdlRMGapAnalysis", "AdlRmGapAnalysis", IUMode, adlRmGapAnalysi.ProjectNo, adlRmGapAnalysi.AdlGapAnalysisID);

                        var status = "";

                        if (adlRmGapAnalysi.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlRmGapAnalysi.ProjectNo, "", formName, deptName, adlRmGapAnalysi.StartDate, adlRmGapAnalysi.EndDate, status, empID, adlRmGapAnalysi.AdlGapAnalysisID);

                        return true;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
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

        public object GetAdlRMGapAnalysisList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var AdlRMGapAnalysisList = (from a in db.AdlRmGapAnalysis
                                            join b in db.ProjectApprovalMsts on a.ProjectNo equals b.ProjectNo
                                            join c in db.ProposalMsts on b.ProposalNo equals c.ProposalNo
                                            join d in db.DosageFormInfoes on c.DosageForm equals d.DosageCode
                                            join t in db.TherapeuticInfoes on c.TherapeuticClass equals t.TherapeuticCode
                                            join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                            where r.EmployeeID == empId
                                            select new
                                            {
                                                a.AdlGapAnalysisID,
                                                a.ProjectNo,
                                                c.GenericStrength,
                                                c.DosageForm,
                                                d.DosageName,
                                                t.TherapeuticName,
                                                b.ProposalNo,
                                                a.StartDate,
                                                a.EndDate,
                                                a.Remarks
                                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AdlRMGapAnalysisList;
            }
        }
    }
}