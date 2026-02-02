using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class ItemMethodValidationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.VW_ProductInfo
                            join b in db.MicroItemMethodFinalizes on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.MicroItemMethodValidations where b.QAControlNo==x.QAControlNo select x.ProjectNo).Contains(a.ProjectNo)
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

        public object GetItemList(string ProjectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var ItemList = (from a in db.MicroItemMethodFinalizes
                                join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                where !(from x in db.MicroItemMethodValidations select x.QAControlNo).Contains(a.QAControlNo)
                                && a.ProjectNo == ProjectNo
                                select new
                                {
                                    a.ItemName,
                                    a.ItemTypeCode,
                                    b.ItemTypeName,
                                    a.QAControlNo,
                                    a.TrialNo
                                }).Distinct().ToList();
                return ItemList;
            }
        }

        public bool InserData(MicroItemMethodValidation data, string formName, string deptName)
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
                        int ValidationNo = (from a in obj.MicroItemMethodValidations
                                            select a.ProjectNo).Count();
                        data.ValidationNo = ValidationNo + 1;

                        data.ValidatedBy = empId;

                        obj.MicroItemMethodValidations.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.ValidationID.ToString();
                        MaxCode = data.ValidationNo.ToString();

                        _adt.InsertAudit("frmItemMethodValidation", "ItemMethodValidation", IUMode, data.ProjectNo, data.ValidationID);

                        int Status1 = (from a in obj.MicroItemMethodValidations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int Status2 = (from a in obj.MicroItemMethodFinalizes
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = Status1 + " Item(s) method validation complete out of " + Status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.ValidationID);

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

        public bool UpdateData(MicroItemMethodValidation data, string formName, string deptName)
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
                        db.MicroItemMethodValidations.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.ValidationStatus).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = data.ValidationID.ToString();
                        _adt.InsertAudit("frmItemMethodValidation", "ItemMethodValidation", IUMode, data.ProjectNo, data.ValidationID);

                        int Status1 = (from a in db.MicroItemMethodValidations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int Status2 = (from a in db.MicroItemMethodFinalizes
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = Status1 + " Item(s) method validation complete out of " + Status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.ValidationID);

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

                var list = (from a in db.MicroItemMethodValidations
                            join c in db.ItemTypeInfoes on a.ItemTypeCode equals c.ItemTypeCode
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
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
                                a.ValidationNo,
                                a.ValidationStatus,
                                a.ItemName,
                                a.QAControlNo,
                                a.TrialNo,
                                a.StartDate,
                                a.EndDate,
                                a.ValidatedBy,
                                a.Remarks,
                                a.ValidationID
                            }).Distinct().ToList();
                return list;
            }
        }
    }
}