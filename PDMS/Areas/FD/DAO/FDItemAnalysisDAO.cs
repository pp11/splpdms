using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class FDItemAnalysisDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public bool InsertFDItemAnalysis(FDItemAnalysi fDItemAnalysis, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (fDItemAnalysis != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDItemAnalysis.AnalysisBy = empID;
                        obj.FDItemAnalysis.Add(fDItemAnalysis);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = fDItemAnalysis.FDItemAnalysisID.ToString();

                        //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmFDItemAnalysis", "FDItemAnalysis", IUMode, fDItemAnalysis.ProjectNo, fDItemAnalysis.FDItemAnalysisID);

                        var enteredBy = empId.ToString();
                        var minDate = obj.FDItemAnalysis.Where(x => x.ProjectNo == fDItemAnalysis.ProjectNo).Min(s => s.StartDate);
                        var maxDate = obj.FDItemAnalysis.Where(x => x.ProjectNo == fDItemAnalysis.ProjectNo).Max(s => s.EndDate);

                        var itemAnalysisCount = (from a in obj.FDItemAnalysis
                                                 where a.ProjectNo == fDItemAnalysis.ProjectNo
                                                 && a.EndDate != null
                                                 select a.ItemName).Count();

                        var status = "No of Item Analysis Complete" + ":" + itemAnalysisCount;

                        _adt.InsertActivityStatus(fDItemAnalysis.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, fDItemAnalysis.FDItemAnalysisID);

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

        public bool UpdateFDItemAnalysis(FDItemAnalysi fDItemAnalysi, string formName, string deptName)
        {
            IUMode = "U";
            
            if (fDItemAnalysi != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDItemAnalysis.Attach(fDItemAnalysi);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDItemAnalysi.AnalysisBy = empId;
                        var entry = db.Entry(fDItemAnalysi);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.ItemTypeCode).IsModified = false;
                        entry.Property(e => e.ItemName).IsModified = false;

                        db.SaveChanges();

                        MaxID = fDItemAnalysi.FDItemAnalysisID.ToString();

                        _adt.InsertAudit("frmFDItemAnalysis", "FDItemAnalysis", IUMode, fDItemAnalysi.ProjectNo, fDItemAnalysi.FDItemAnalysisID);

                        var enteredBy = empId;
                        var minDate = db.FDItemAnalysis.Where(x => x.ProjectNo == fDItemAnalysi.ProjectNo).Min(s => s.StartDate);
                        var maxDate = db.FDItemAnalysis.Where(x => x.ProjectNo == fDItemAnalysi.ProjectNo).Max(s => s.EndDate);

                        var itemAnalysisCount = (from a in db.FDItemAnalysis
                                                 where a.ProjectNo == fDItemAnalysi.ProjectNo
                                                 && a.EndDate != null
                                                 select a.ItemName).Count();

                        var status = "No of Item Analysis Complete" + ":" + itemAnalysisCount;

                        _adt.InsertActivityStatus(fDItemAnalysi.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, fDItemAnalysi.FDItemAnalysisID);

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

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join p in db.FDPreformulationStudies on pa.ProjectNo equals p.ProjectNo
                                      join a in db.FDInformProjectItemMsts on pa.ProjectNo equals a.ProjectNo
                                      join b in db.FDInformProjectItemDtls on a.InformProjectItemMstID equals b.InformProjectItemMstID
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from c in db.FDItemAnalysis where b.ItemName == c.ItemName select c.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.Department,
                                          pa.TherapeuticName
                                      }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProjectList;
            }
        }

        public object GetItemDetailsByItemTypeCode(string itemTypeCode, string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intItemTypeCode = Convert.ToInt32(itemTypeCode);

                var itemDetailsByItemTypeCode =
                    (from p in db.FDInformProjectItemMsts
                     join pa in db.FDInformProjectItemDtls on p.InformProjectItemMstID equals pa.InformProjectItemMstID
                     where pa.ItemTypeCode == intItemTypeCode && p.ProjectNo == projectNo
                     where !(from c in db.FDItemAnalysis where pa.ItemName == c.ItemName select c.ProjectNo).Contains(p.ProjectNo)
                     orderby pa.ItemName
                     select new
                     {
                         ItemDetails = pa.ItemName,
                         ItemSpecification = ""
                     }).Distinct().ToList();
                return itemDetailsByItemTypeCode;
            }
        }

        public object GetFDItemAnalysisList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var fdItemAnalysisList = (from a in db.FDItemAnalysis
                                          join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                          join i in db.ItemTypeInfoes on a.ItemTypeCode equals i.ItemTypeCode
                                          join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                          where r.EmployeeID == empId
                                          orderby a.ProjectNo descending, a.ItemName
                                          select new
                                          {
                                              a.FDItemAnalysisID,
                                              a.ProjectNo,
                                              b.GenericStrength,
                                              b.DosageForm,
                                              b.DosageName,
                                              b.Department,
                                              b.TherapeuticName,
                                              a.ItemTypeCode,
                                              i.ItemTypeName,
                                              ItemDetails = a.ItemName,
                                              a.StartDate,
                                              a.EndDate,
                                              a.Remarks
                                          }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return fdItemAnalysisList;
            }
        }
    }
}