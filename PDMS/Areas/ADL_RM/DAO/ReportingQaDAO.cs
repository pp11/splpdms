using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_RM.DAO
{
    public class ReportingQaDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.VW_ProductInfo
                            join b in db.AdlRmMethodTransfers on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where c.EmployeeID == empId

                            select new
                            {
                                a.ProjectNo,
                                a.GenericStrength,
                                a.DosageName,
                                a.TherapeuticName,
                                a.Department
                            }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return list;
            }
        }

        public object GetItemList(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var itemList = (from a in db.AdlRmMethodTransfers
                                join b in db.QALogBookEntries on a.QAControlNo equals b.QAControlNo
                                join c in db.ItemTypeInfoes on a.ItemTypeCode equals c.ItemTypeCode
                                where a.ProjectNo == b.ProjectNo
                                && a.ProjectNo == projectNo
                                && !(from x in db.AdlRmReportingQAInfoes select x.QAControlNo).Contains(a.QAControlNo)
                                select new
                                {
                                    a.ProjectNo,
                                    a.ItemTypeCode,
                                    c.ItemTypeName,
                                    a.ItemName,
                                    a.QAControlNo,
                                    b.ManufacturerName,
                                    b.SupplierName,
                                    b.LocalAgentName
                                }).ToList();
                return itemList;
            }
        }

        public bool InserData(AdlRmReportingQAInfo data, string formName, string deptName)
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
                        data.ReportedBy = empId;

                        obj.AdlRmReportingQAInfoes.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.ID.ToString();
                        _adt.InsertAudit("frmReportingQa", "ReportingQa", IUMode, data.ProjectNo, data.ID);

                        // Start Activity Status Info
                        var minDate = obj.AdlRmReportingQAInfoes.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.QAReportDate);
                        var maxDate = obj.AdlRmReportingQAInfoes.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.QAReportDate);

                        int vMethodTransfer = (from a in obj.AdlRmMethodTransfers
                                               where a.ProjectNo == data.ProjectNo
                                               select a.ItemName).Count();

                        int vReportingToQa = (from a in obj.AdlRmReportingQAInfoes
                                              where a.ProjectNo == data.ProjectNo
                                              select a.ItemName).Count();

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, maxDate, vMethodTransfer + " Item(s) method transfer complete, " + vReportingToQa + " Item(s) reporting to QA ", empId, data.ID);
                        //End Activity Status Info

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

        public bool UpdateData(AdlRmReportingQAInfo data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlRmReportingQAInfoes.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ItemName).IsModified = true;
                        entry.Property(e => e.ItemTypeCode).IsModified = true;
                        entry.Property(e => e.ItemName).IsModified = true;
                        entry.Property(e => e.QAReportDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmReportingQa", "ReportingQa", IUMode, "", data.ID);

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

                var list = (
                            from a in db.AdlRmReportingQAInfoes
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join d in db.ItemTypeInfoes on a.ItemTypeCode equals d.ItemTypeCode
                            join e in db.QALogBookEntries on a.ProjectNo equals e.ProjectNo
                            join x in db.EmpProjectMappings on a.ProjectNo equals x.ProjectNo
                            where a.ItemTypeCode == e.ItemTypeCode
                            && a.QAControlNo == e.QAControlNo
                            && x.EmployeeID == empId

                            select new
                            {
                                a.ID,
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.TherapeuticName,
                                b.Department,
                                a.ItemTypeCode,
                                d.ItemTypeName,
                                a.ItemName,
                                a.QAControlNo,
                                a.Remarks,
                                a.QAReportDate,
                                e.ManufacturerName,
                                e.SupplierName,
                                e.LocalAgentName,
                                a.ReportedBy
                            }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return list;
            }
        }
    }
}