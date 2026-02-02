using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class ItemMethodFinalizeDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {//dfsfs
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.VW_ProductInfo
                            join b in db.MicroItemDocumentations on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.MicroItemMethodFinalizes where b.QAControlNo == x.QAControlNo select x.ProjectNo).Contains(a.ProjectNo)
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
                var ItemList = (from a in db.MicroItemDocumentations
                                join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                where !(from x in db.MicroItemMethodFinalizes select x.QAControlNo).Contains(a.QAControlNo)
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

        public bool InserData(MicroItemMethodFinalize data, string formName, string deptName)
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
                        data.FinalizeBy = empId;
                        data.ApprovedBy = empId;

                        obj.MicroItemMethodFinalizes.Add(data);
                        obj.SaveChanges();
                        MaxID = data.FinalizeID.ToString();
                        isTrue = true;
                        _adt.InsertAudit("frmItemMethodFinalize", "ItemMethodFinalize", IUMode, data.ProjectNo, data.FinalizeID);

                        int Status1 = (from a in obj.MicroItemMethodFinalizes
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int Status2 = (from a in obj.MicroItemDocumentations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = Status1 + " Item(s) method finalization complete out of " + Status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.FinalizeID);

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

        public bool UpdateData(MicroItemMethodFinalize data, string formName, string deptName)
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
                        db.MicroItemMethodFinalizes.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.QAControlNo).IsModified = true;
                        entry.Property(e => e.ItemTypeCode).IsModified = true;
                        entry.Property(e => e.ItemName).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.ApprovedDate).IsModified = true;
                        entry.Property(e => e.TransferDate).IsModified = true;
                        entry.Property(e => e.FinalizeStatus).IsModified = true;
                        entry.Property(e => e.FinalizeID).IsModified = true;
                        entry.Property(e => e.ApprovedBy).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = data.FinalizeID.ToString();
                        _adt.InsertAudit("frmItemMethodFinalize", "ItemMethodFinalize", IUMode, data.ProjectNo, data.FinalizeID);

                        int Status1 = (from a in db.MicroItemMethodFinalizes
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int Status2 = (from a in db.MicroItemDocumentations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = Status1 + " Item(s) method finalization complete out of " + Status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.FinalizeID);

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

                var list = (from a in db.MicroItemMethodFinalizes
                            join c in db.ItemTypeInfoes on a.ItemTypeCode equals c.ItemTypeCode
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join x in db.MicroItemMethodValidations on a.ProjectNo equals x.ProjectNo into leftJoin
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
                                a.FinalizeStatus,
                                a.ItemName,
                                a.QAControlNo,
                                a.TrialNo,
                                a.StartDate,
                                a.EndDate,
                                a.ApprovedDate,
                                a.TransferDate,
                                a.FinalizeBy,
                                a.ApprovedBy,
                                a.Remarks,
                                a.FinalizeID,
                                ValidationID = (int?)x.ValidationID
                            }).Distinct().ToList();
                return list;
            }
        }
    }
}