using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_RM.DAO
{
    public class ItemAnalysisDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from a in db.VW_ProductInfo
                                      join b in db.PoReceiveInfoes on a.ProjectNo equals b.ProjectNo
                                      join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                      where !(from d in db.AdlRmItemAnalysis select d.QAControlNo).Contains(b.QAControlNo)
                                      //&& (from x in db.PoReceiveInfoes select x.QAControlNo).Contains(b.QAControlNo)
                                      //&& (from y in db.AdlRmGapAnalysis select y.ProjectNo).Contains(a.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby a.ProjectNo descending
                                      select new
                                      {
                                          a.ProjectNo,
                                          a.GenericStrength,
                                          a.DosageName,
                                          a.TherapeuticName,
                                          a.Department
                                      }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return allProjectList;
            }
        }

        public object GetItemList(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var itemList = (from p in db.QALogBookEntries
                                join pa in db.ItemTypeInfoes on p.ItemTypeCode equals pa.ItemTypeCode
                                where p.ProjectNo == projectNo
                                && !(from a in db.AdlRmItemAnalysis select a.QAControlNo).Contains(p.QAControlNo)
                                && (from x in db.PoReceiveInfoes select x.QAControlNo).Contains(p.QAControlNo)
                                select new
                                {
                                    p.ItemName,
                                    p.ItemTypeCode,
                                    pa.ItemTypeName,
                                    p.QAControlNo,
                                    p.ManufacturerName,
                                    p.SupplierName,
                                    p.LocalAgentName
                                }).ToList();
                return itemList;
            }
        }

        public bool InsertItemAnalysis(AdlRmItemAnalysi adlRmItemAnalysi, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (adlRmItemAnalysi != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        adlRmItemAnalysi.AnalysisBy = empID;
                        obj.AdlRmItemAnalysis.Add(adlRmItemAnalysi);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = adlRmItemAnalysi.AdlItemAnalysisID.ToString();

                        //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmItemAnalysis", "AdlRmItemAnalysis", IUMode, adlRmItemAnalysi.ProjectNo, adlRmItemAnalysi.AdlItemAnalysisID);

                        var status = "";

                        if (adlRmItemAnalysi.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(adlRmItemAnalysi.ProjectNo, "", formName, deptName, adlRmItemAnalysi.StartDate, adlRmItemAnalysi.EndDate, status, empID, adlRmItemAnalysi.AdlItemAnalysisID);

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

        public bool UpdateItemAnalysis(AdlRmItemAnalysi adlRmItemAnalysi, string formName, string deptName)
        {
            IUMode = "U";
            if (adlRmItemAnalysi != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlRmItemAnalysis.Attach(adlRmItemAnalysi);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlRmItemAnalysi.AnalysisBy = empId;
                        var entry = db.Entry(adlRmItemAnalysi);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.QAShareDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = adlRmItemAnalysi.AdlItemAnalysisID.ToString();

                        _adt.InsertAudit("frmItemAnalysis", "AdlRmItemAnalysis", IUMode, adlRmItemAnalysi.ProjectNo, adlRmItemAnalysi.AdlItemAnalysisID);

                        var status = "";

                        status = adlRmItemAnalysi.EndDate != null ? "Complete" : "Incomplete";

                        _adt.InsertActivityStatus(adlRmItemAnalysi.ProjectNo, "", formName, deptName, adlRmItemAnalysi.StartDate, adlRmItemAnalysi.EndDate, status, empId, adlRmItemAnalysi.AdlItemAnalysisID);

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

        public object GetItemAnalysisList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var itemAnalysisList = (from a in db.AdlRmItemAnalysis
                                        join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                        join c in db.QALogBookEntries on a.QAControlNo equals c.QAControlNo
                                        join d in db.VW_ProductInfo on a.ProjectNo equals d.ProjectNo
                                        join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                        where r.EmployeeID == empId
                                        orderby a.ProjectNo descending
                                        select new
                                        {
                                            a.AdlItemAnalysisID,
                                            a.ProjectNo,
                                            d.GenericStrength,
                                            d.DosageName,
                                            d.TherapeuticName,
                                            d.Department,
                                            a.ItemTypeCode,
                                            b.ItemTypeName,
                                            a.ItemName,
                                            a.QAControlNo,
                                            c.ManufacturerName,
                                            c.SupplierName,
                                            c.LocalAgentName,
                                            a.Result,
                                            a.StartDate,
                                            a.EndDate,
                                            a.QAShareDate,
                                            a.Remarks
                                        }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return itemAnalysisList;
            }
        }

        public object GetProjectForReport()
        {
            //test
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from vp in db.VW_ProductInfo
                            join u in db.AdlRmItemAnalysis on vp.ProjectNo equals u.ProjectNo
                            join pa in db.ProjectApprovalMsts on vp.ProjectNo equals pa.ProjectNo
                            join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode
                            join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode
                            join e in db.EmpProjectMappings on u.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                vp.ProjectNo,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.Department,
                                vp.TherapeuticName,
                                co.CompanyName,
                                cu.CompUnitName
                            }).Distinct().ToList();

                return list;
            }
        }

        public object ItemAnalysisStADLRMForReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_ItemAnalysisSTAdlRm
                             where vr.ProjectNo == projNo
                             select new
                             {
                                 vr.ProjectNo,
                                 vr.GenericStrength,
                                 vr.DosageName,
                                 vr.TherapeuticName,
                                 vr.CompanyName,
                                 vr.CompUnitName,
                                 vr.QAControlNo,
                                 vr.ItemName,
                                 vr.ItemTypeName,
                                 vr.AnalysisDuration,
                                 vr.QAShareDate,
                                 vr.ResultShareDate,
                                 vr.ApprovalStatus,
                                 vr.CheckedStatus,
                                 vr.QAResult
                             }).Distinct().ToList().OrderBy(x => x.QAControlNo);

                return pList;
            }
        }
    }
}