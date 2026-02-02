using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class ItemSpecStpPrepareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
         

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.VW_ProductInfo
                            join b in db.QALogBookEntries on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where b.MicrobiologyStatus == "YES"
                             && c.EmployeeID == empId

                            select new
                            {
                                a.ProjectNo,
                                a.GenericStrength,
                                a.DosageName,
                                a.TherapeuticName,
                                a.Department
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object GetItemList(string ProjectNo, string MethodType)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var ItemList = (from a in db.QALogBookEntries
                                join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                where a.ProjectNo == ProjectNo
                                select new
                                {
                                    a.ItemName,
                                    a.ItemTypeCode,
                                    b.ItemTypeName,
                                    a.QAControlNo
                                }).ToList();
                return ItemList;
            }
        }

        public string GetDuplicateMethod(string ProjectNo, string MethodType, string QAControlNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int slno = (from a in db.MicroItemSpecStpPrepares
                            where a.ProjectNo == ProjectNo
                               && a.MethodType == MethodType
                               && a.QAControlNo == QAControlNo
                            select a.ProjectNo).Count();

                string countMethodType = slno.ToString();
                return countMethodType;
            }
        }

        public int GetMethodCount(string ProjectNo, string QAControlNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int Count = (from a in db.MicroItemSpecStpPrepares
                             where a.ProjectNo == ProjectNo
                             && a.QAControlNo == QAControlNo
                             && a.MethodType == "SPEC"
                             select a.MethodType)
                            .Union(from a in db.MicroItemSpecStpPrepares
                                   where a.ProjectNo == ProjectNo
                                   && a.QAControlNo == QAControlNo
                                   && a.MethodType == "STP"
                                   select a.MethodType).Count();

                return Count;
            }
        }

        public bool InserData(MicroItemSpecStpPrepare data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            //string depID = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    string empID = HttpContext.Current.Session["empID"].ToString();
                    try
                    {
                        data.PreparedBy = empID;
                        obj.MicroItemSpecStpPrepares.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        _adt.InsertAudit("frmItemSpecStpPrepare", "MicroItemSpecStpPrepare", IUMode, data.ProjectNo, data.SpecStpID);

                        var status = "";

                        var minDate = obj.MicroItemSpecStpPrepares.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.MicroItemSpecStpPrepares
                                            where a.ProjectNo == data.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.MicroItemSpecStpPrepares.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        //var enteredBy = empID.ToString();

                        var SpecCount = (from a in obj.MicroItemSpecStpPrepares
                                         where a.ProjectNo == data.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var StpCount = (from a in obj.MicroItemSpecStpPrepares
                                        where a.ProjectNo == data.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        int Status2 = (from a in obj.QALogBookEntries
                                       where a.ProjectNo == data.ProjectNo
                                       && a.MicrobiologyStatus == "Yes"
                                       select a.ItemName).Count();

                        int Status1 = (from a in obj.MicroItemSpecStpPrepares
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        if (SpecCount > 0 && StpCount > 0)
                        {
                            status = Status1 + " Item(s) stp and spec prepare complete out of " + Status2;
                        }
                        else
                        {
                            status = "Inomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, mDate, status, empID, data.SpecStpID);

                        return isTrue;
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
            return isTrue;
        }

        public bool UpdateData(MicroItemSpecStpPrepare data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.MicroItemSpecStpPrepares.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.QAControlNo).IsModified = true;
                        entry.Property(e => e.SampleReceiveDate).IsModified = true;
                        entry.Property(e => e.ItemTypeCode).IsModified = true;
                        entry.Property(e => e.ItemName).IsModified = true;
                        entry.Property(e => e.MethodType).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.PreparedBy).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmItemSpecStpPrepare", "MicroItemSpecStpPrepare", IUMode, data.ProjectNo, data.SpecStpID);

                        var status = "";

                        var minDate = db.MicroItemSpecStpPrepares.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.MicroItemSpecStpPrepares
                                            where a.ProjectNo == data.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.MicroItemSpecStpPrepares.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        //var enteredBy = empID.ToString();

                        var SpecCount = (from a in db.MicroItemSpecStpPrepares
                                         where a.ProjectNo == data.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var StpCount = (from a in db.MicroItemSpecStpPrepares
                                        where a.ProjectNo == data.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        int Status2 = (from a in db.QALogBookEntries
                                       where a.ProjectNo == data.ProjectNo
                                       && a.MicrobiologyStatus == "Yes"
                                       select a.ItemName).Count();

                        int Status1 = (from a in db.MicroItemSpecStpPrepares
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        if (SpecCount > 0 && StpCount > 0)
                        {
                            status = Status1 + " Item(s) stp and spec prepare complete out of " + Status2;
                        }
                        else
                        {
                            status = "Inomplete";
                        }
                        string empID = HttpContext.Current.Session["empID"].ToString();

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, mDate, status, empID, data.SpecStpID);

                        return isTrue;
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
            return isTrue;
        }

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.MicroItemSpecStpPrepares
                            join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            join d in db.VW_ProductInfo on a.ProjectNo equals d.ProjectNo
                            join x in db.MicroItemSamplings on a.ProjectNo equals x.ProjectNo into leftJoin
                            from x in leftJoin.DefaultIfEmpty()
                            where c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                d.GenericStrength,
                                d.DosageName,
                                d.TherapeuticName,
                                d.Department,
                                a.ItemTypeCode,
                                b.ItemTypeName,
                                a.ItemName,
                                a.MethodType,
                                a.QAControlNo,
                                a.SampleReceiveDate,
                                a.StartDate,
                                a.EndDate,
                                a.PreparedBy,
                                a.Remarks,
                                a.SpecStpID,
                                SamplingID = (int?)x.SamplingID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }
    }
}