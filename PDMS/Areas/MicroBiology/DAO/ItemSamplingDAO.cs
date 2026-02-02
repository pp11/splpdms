using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class ItemSamplingDAO : ReturnData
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
                            where !(from x in db.MicroItemSamplings where x.ItemTypeCode==b.ItemTypeCode && x.ItemName==b.ItemName select x.ProjectNo).Contains(a.ProjectNo)
                            && c.EmployeeID == empId

                            select new
                            {
                                a.ProjectNo,
                                a.GenericStrength,
                                a.DosageName,
                                a.TherapeuticName,
                                a.Department
                            }).Distinct().ToList();

                return list;
            }
        }

        public object GetItemList(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var itemList = (from a in db.MicroItemSpecStpPrepares
                                join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                where !(from x in db.MicroItemSamplings select x.QAControlNo).Contains(a.QAControlNo)
                                && a.ProjectNo == projectNo
                                select new
                                {
                                    a.ItemName,
                                    a.ItemTypeCode,
                                    b.ItemTypeName,
                                    a.QAControlNo
                                }).Distinct().ToList();
                return itemList;
            }
        }

        public bool InserData(MicroItemSampling data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            string empId = HttpContext.Current.Session["empID"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.SamplingBy = empId;

                        int samplingNo = (from a in obj.MicroItemSamplings
                                          select a.ProjectNo).Count();
                        data.SamplingNo = samplingNo + 1;

                        obj.MicroItemSamplings.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = data.SamplingNo.ToString();
                        MaxID = data.SamplingID.ToString();
                        _adt.InsertAudit("frmItemSampling", "MicroItemSampling", IUMode, data.ProjectNo, data.SamplingID);

                        int status2 = (from a in obj.MicroItemSpecStpPrepares
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int status1 = (from a in obj.MicroItemSamplings
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        string status;

                        if (data.EndDate != null)
                        {
                            status = status1 + " Item(s) sampling complete out of " + status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.SamplingID);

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

        public bool UpdateData(MicroItemSampling data, string formName, string deptName)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.MicroItemSamplings.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.QAControlNo).IsModified = true;
                        entry.Property(e => e.ItemTypeCode).IsModified = true;
                        entry.Property(e => e.ItemName).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.SamplingBy).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = data.SamplingID.ToString();
                        _adt.InsertAudit("frmItemSampling", "MicroItemSampling", IUMode, data.ProjectNo, data.SamplingID);

                        int status2 = (from a in db.MicroItemSpecStpPrepares
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int status1 = (from a in db.MicroItemSamplings
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        string status;

                        if (data.EndDate != null)
                        {
                            status = status1 + " Item(s) sampling complete out of " + status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.SamplingID);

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

                var list = (from a in db.MicroItemSamplings
                            join c in db.ItemTypeInfoes on a.ItemTypeCode equals c.ItemTypeCode
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join x in db.MicroItemTestingMsts on a.ProjectNo equals x.ProjectNo into leftJoin
                            from x in leftJoin.DefaultIfEmpty()

                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.TherapeuticName,
                                b.Department,
                                a.ItemTypeCode,
                                c.ItemTypeName,
                                a.ItemName,
                                a.QAControlNo,
                                a.StartDate,
                                a.EndDate,
                                a.SamplingBy,
                                a.Remarks,
                                a.SamplingID,
                                a.SamplingNo,
                                TestingMstID = (int?)x.TestingMstID
                            }).Distinct().ToList();
                return list;
            }
        }
    }
}