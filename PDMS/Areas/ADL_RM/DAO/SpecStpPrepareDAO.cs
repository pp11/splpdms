using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_RM.DAO
{
    public class SpecStpPrepareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from a in db.VW_ProductInfo
                                      join b in db.QALogBookEntries on a.ProjectNo equals b.ProjectNo
                                      join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                      where (from x in db.AdlRmItemAnalysis select x.QAControlNo).Contains(b.QAControlNo)
                                      && r.EmployeeID == empId
                                      orderby a.ProjectNo descending, b.ItemName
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
                var itemList = (from p in db.AdlRmItemAnalysis
                                join q in db.QALogBookEntries on p.QAControlNo equals q.QAControlNo
                                join pa in db.ItemTypeInfoes on p.ItemTypeCode equals pa.ItemTypeCode
                                where p.ProjectNo == projectNo
                                && (from a in db.AdlRmItemAnalysis select a.QAControlNo).Contains(p.QAControlNo)
                                //   && !(from b in db.AdlRmSpecStpPrepares select b.QAControlNo).Contains(p.QAControlNo)
                                select new
                                {
                                    p.ItemName,
                                    p.ItemTypeCode,
                                    pa.ItemTypeName,
                                    p.QAControlNo,
                                    q.ManufacturerName,
                                    q.SupplierName,
                                    q.LocalAgentName
                                }).Distinct().ToList();
                return itemList;
            }
        }

        public bool InsertSpecStpPrepare(AdlRmSpecStpPrepare adlRmSpecStpPrepare, string formName, string deptName)
        {
            IUMode = "I";
            MaxCode = "";

            if (adlRmSpecStpPrepare != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        adlRmSpecStpPrepare.PrepareBy = empID;
                        obj.AdlRmSpecStpPrepares.Add(adlRmSpecStpPrepare);
                        obj.SaveChanges();

                        MaxID = adlRmSpecStpPrepare.AdlRmSpecStpPrepareID.ToString();

                        _adt.InsertAudit("frmSpecStpPrepare", "AdlRmSpecStpPrepare", IUMode, adlRmSpecStpPrepare.ProjectNo, adlRmSpecStpPrepare.AdlRmSpecStpPrepareID);

                        var status = "";

                        var minDate = obj.AdlRmSpecStpPrepares.Where(x => x.ProjectNo == adlRmSpecStpPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.AdlRmSpecStpPrepares
                                            where a.ProjectNo == adlRmSpecStpPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.AdlRmSpecStpPrepares.Where(x => x.ProjectNo == adlRmSpecStpPrepare.ProjectNo).Min(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;

                        var specCount = (from a in obj.AdlRmSpecStpPrepares
                                         where a.ProjectNo == adlRmSpecStpPrepare.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var stpCount = (from a in obj.AdlRmSpecStpPrepares
                                        where a.ProjectNo == adlRmSpecStpPrepare.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        if (specCount > 0 && stpCount > 0)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Inomplete";
                        }
                        _adt.InsertActivityStatus(adlRmSpecStpPrepare.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, adlRmSpecStpPrepare.AdlRmSpecStpPrepareID);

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

        public bool UpdateSpecStpPrepare(AdlRmSpecStpPrepare adlRmSpecStpPrepare, string formName, string deptName)
        {
            IUMode = "U";
            if (adlRmSpecStpPrepare != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlRmSpecStpPrepares.Attach(adlRmSpecStpPrepare);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlRmSpecStpPrepare.PrepareBy = empId;
                        var entry = db.Entry(adlRmSpecStpPrepare);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.MethodType).IsModified = false;
                        entry.Property(e => e.ShareWithOthersDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = adlRmSpecStpPrepare.AdlRmSpecStpPrepareID.ToString();

                        _adt.InsertAudit("frmSpecStpPrepare", "AdlRmSpecStpPrepare", IUMode, adlRmSpecStpPrepare.ProjectNo, adlRmSpecStpPrepare.AdlRmSpecStpPrepareID);

                        var status = "";

                        var minDate = db.AdlRmSpecStpPrepares.Where(x => x.ProjectNo == adlRmSpecStpPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.AdlRmSpecStpPrepares
                                            where a.ProjectNo == adlRmSpecStpPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.AdlRmSpecStpPrepares.Where(x => x.ProjectNo == adlRmSpecStpPrepare.ProjectNo).Min(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empId;

                        var specCount = (from a in db.AdlRmSpecStpPrepares
                                         where a.ProjectNo == adlRmSpecStpPrepare.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var stpCount = (from a in db.AdlRmSpecStpPrepares
                                        where a.ProjectNo == adlRmSpecStpPrepare.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        if (specCount > 0 && stpCount > 0)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Inomplete";
                        }
                        _adt.InsertActivityStatus(adlRmSpecStpPrepare.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, adlRmSpecStpPrepare.AdlRmSpecStpPrepareID);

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

        public object GetSpecStpPrepareList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var specStpPrepareList = (from a in db.AdlRmSpecStpPrepares
                                          join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                          join c in db.QALogBookEntries on a.QAControlNo equals c.QAControlNo
                                          join d in db.VW_ProductInfo on a.ProjectNo equals d.ProjectNo
                                          join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                          where r.EmployeeID == empId
                                          orderby a.ProjectNo descending, a.ItemName
                                          select new
                                          {
                                              a.AdlRmSpecStpPrepareID,
                                              a.ProjectNo,
                                              d.GenericStrength,
                                              d.DosageName,
                                              d.Department,
                                              d.TherapeuticName,
                                              a.ItemTypeCode,
                                              b.ItemTypeName,
                                              a.ItemName,
                                              a.QAControlNo,
                                              c.ManufacturerName,
                                              c.SupplierName,
                                              c.LocalAgentName,
                                              a.MethodType,
                                              a.StartDate,
                                              a.EndDate,
                                              a.ShareWithOthersDate,
                                              a.Remarks
                                          }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return specStpPrepareList;
            }
        }

        public string GetDuplicateMethod(string projectNo, string methodType, string qaControlNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int slno = (from a in db.AdlRmSpecStpPrepares
                            where a.ProjectNo == projectNo
                            && a.MethodType == methodType
                            && a.QAControlNo == qaControlNo
                            select a.ProjectNo).Count();

                string countMethodType = slno.ToString();
                return countMethodType;
            }
        }
    }
}