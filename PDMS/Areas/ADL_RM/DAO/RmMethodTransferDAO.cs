using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_RM.DAO
{
    public class RmMethodTransferDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.VW_ProductInfo
                            join b in db.AdlRmSpecStpPrepares on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where c.EmployeeID == empId
                            &&  !(from c in db.AdlRmMethodTransfers select c.QAControlNo).Contains(b.QAControlNo)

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

        public object GetItemList(string ProjectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var ItemList = (from a in db.QALogBookEntries
                                join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                //join c in db.AdlRmSpecStpPrepares on a.ProjectNo equals c.ProjectNo
                                where a.ProjectNo == ProjectNo
                                && !(from c in db.AdlRmMethodTransfers select c.QAControlNo).Contains(a.QAControlNo)
                                && (from x in db.AdlRmSpecStpPrepares select x.QAControlNo).Contains(a.QAControlNo)
                                select new
                                {
                                    a.ItemName,
                                    a.ItemTypeCode,
                                    b.ItemTypeName,
                                    a.QAControlNo,
                                    a.ManufacturerName,
                                    a.SupplierName,
                                    a.LocalAgentName
                                }).Distinct().ToList();
                return ItemList;
            }
        }

        public bool InserData(AdlRmMethodTransfer data, string formName, string deptName)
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
                        data.TransferBy = empId;
                        //data.DepartmentCode = depID;
                        obj.AdlRmMethodTransfers.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.AdlRmMethodTransferID.ToString();
                        _adt.InsertAudit("frmRmMethodTransfer", "RmMethodTransfer", IUMode, data.ProjectNo, data.AdlRmMethodTransferID);

                        string status;

                        if (data.AnalyticalActivityEndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.AnalyticalActivityStartDate, data.AnalyticalActivityEndDate, status, empId, data.AdlRmMethodTransferID);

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

        public bool UpdateData(AdlRmMethodTransfer data, string formName, string deptName)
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
                        db.AdlRmMethodTransfers.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ItemName).IsModified = true;
                        entry.Property(e => e.ItemTypeCode).IsModified = true;
                        entry.Property(e => e.ProtocolApprovalDate).IsModified = true;
                        entry.Property(e => e.FinalReportApprovalDate).IsModified = true;
                        entry.Property(e => e.AnalyticalActivityStartDate).IsModified = true;
                        entry.Property(e => e.AnalyticalActivityEndDate).IsModified = true;
                        entry.Property(e => e.DocStartDate).IsModified = true;
                        entry.Property(e => e.DocEndDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmRmMethodTransfer", "RmMethodTransfer", IUMode, data.ProjectNo, data.AdlRmMethodTransferID);

                        var status = "";

                        if (data.AnalyticalActivityEndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.AnalyticalActivityStartDate, data.AnalyticalActivityEndDate, status, empId, data.AdlRmMethodTransferID);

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
                            from a in db.AdlRmMethodTransfers
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join d in db.ItemTypeInfoes on a.ItemTypeCode equals d.ItemTypeCode
                            join e in db.QALogBookEntries on a.ProjectNo equals e.ProjectNo
                            join x in db.EmpProjectMappings on a.ProjectNo equals x.ProjectNo
                            where a.ItemTypeCode == e.ItemTypeCode
                            && a.QAControlNo == e.QAControlNo
                            && x.EmployeeID == empId

                            select new
                            {
                                a.AdlRmMethodTransferID,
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
                                a.ProtocolApprovalDate,
                                a.AnalyticalActivityEndDate,
                                a.AnalyticalActivityStartDate,
                                a.DocEndDate,
                                a.DocStartDate,
                                a.FinalReportApprovalDate,
                                e.ManufacturerName,
                                e.SupplierName,
                                e.LocalAgentName
                            }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return list;
            }
        }
    }
}