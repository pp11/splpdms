using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.MicroBiology.DAO
{
    public class ItemDocumentationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.VW_ProductInfo
                            join b in db.MicroItemTestingMsts on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.MicroItemDocumentations where x.ItemTypeCode == b.ItemTypeCode && x.ItemName == b.ItemName select x.ProjectNo).Contains(a.ProjectNo)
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
                var ItemList = (from a in db.MicroItemTestingMsts
                                join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                where !(from x in db.MicroItemDocumentations select x.QAControlNo).Contains(a.QAControlNo)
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

        public bool InserData(MicroItemDocumentation data, string formName, string deptName)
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
                        data.DocumentedBy = empId;

                        obj.MicroItemDocumentations.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.DocumentationID.ToString();
                        _adt.InsertAudit("frmItemDocumentation", "ItemDocumentation", IUMode, data.ProjectNo, data.DocumentationID);

                        int Status1 = (from a in obj.MicroItemDocumentations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int Status2 = (from a in obj.MicroItemTestingMsts
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = Status1 + " Item(s) documentation complete out of " + Status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.DocumentationID);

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

        public bool UpdateData(MicroItemDocumentation data, string formName, string deptName)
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
                        db.MicroItemDocumentations.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.QAControlNo).IsModified = true;
                        entry.Property(e => e.ItemTypeCode).IsModified = true;
                        entry.Property(e => e.ItemName).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.DocumentedBy).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = data.DocumentationID.ToString();
                        _adt.InsertAudit("frmItemDocumentation", "ItemDocumentation", IUMode, data.ProjectNo, data.DocumentationID);

                        int Status1 = (from a in db.MicroItemDocumentations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        int Status2 = (from a in db.MicroItemTestingMsts
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ItemName).Distinct().Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = Status1 + " Item(s) documentation complete out of " + Status2;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.DocumentationID);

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

                var list = (from a in db.MicroItemDocumentations
                            join c in db.ItemTypeInfoes on a.ItemTypeCode equals c.ItemTypeCode
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join x in db.MicroItemMethodFinalizes on a.ProjectNo equals x.ProjectNo into leftJoin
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
                                a.DocumentationStatus,
                                a.ItemName,
                                a.QAControlNo,
                                a.TrialNo,
                                a.StartDate,
                                a.EndDate,
                                a.DocumentedBy,
                                a.Remarks,
                                a.DocumentationID,
                                FinalizeID = (int?)x.FinalizeID
                            }).Distinct().ToList();
                return list;
            }
        }
    }
}