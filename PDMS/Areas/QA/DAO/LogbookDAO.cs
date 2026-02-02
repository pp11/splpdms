using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.QA.DAO
{
    public class LogbookDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForLogbook()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProject = (from si in db.TSDSampleSendInfoes
                                  join vp in db.VW_ProductInfo on si.ProjectNo equals vp.ProjectNo
                                  join vr in db.VW_RequisitionDetails on si.RequisitionNo equals vr.RequisitionNo
                                  join r in db.EmpProjectMappings on si.ProjectNo equals r.ProjectNo
                                  where !(from ql in db.QALogBookEntries where si.ItemTypeCode == ql.ItemTypeCode && si.ItemName == ql.ItemName && si.PoNo == ql.PoNo select ql.RequisitionNo).Contains(si.RequisitionNo)
                                        && vr.ItemTypeName != "Analytical Development Tools"
                                        && r.EmployeeID == empId
                                  select new
                                  {
                                      si.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department
                                  }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProject;
            }
        }

        public object GetRequisitionInfoByProjectNo(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allProject = (from si in db.TSDSampleSendInfoes
                                  join vr in db.VW_RequisitionDetails on si.RequisitionNo equals vr.RequisitionNo
                                  //join po in db.PoMsts on si.PoNo equals po.PoNo
                                  where si.ProjectNo == projectNo && si.ItemTypeCode == vr.ItemTypeCode && si.ItemName == vr.ItemName
                                        && vr.ItemTypeName != "Analytical Development Tools"
                                        && !(from ql in db.QALogBookEntries where si.ItemTypeCode == ql.ItemTypeCode && si.ItemName == ql.ItemName && si.PoNo == ql.PoNo select ql.RequisitionNo).Contains(si.RequisitionNo)

                                  select new
                                  {
                                      si.RequisitionNo,
                                      vr.RequisitionDate,
                                      si.ItemTypeCode,
                                      vr.ItemTypeName,
                                      si.ItemName,
                                      Qty = vr.RequisitionQty,
                                      vr.UnitMeasure,
                                      vr.Specification,
                                      vr.DepartmentName,
                                      si.ManufacturerName,
                                      si.SupplierName,
                                      si.LocalAgentName,
                                      //si.PoNo,
                                      //po.PoDate,
                                      MicrobiologyStatus=vr.MicrobiologyStatus==null ? "No": vr.MicrobiologyStatus
                                  }).Distinct().ToList();
                return allProject;
            }
        }

        public bool InsertOrUpdateLogbook(QALogBookEntry mst, string formName, string deptName)
        {
            string usrid = HttpContext.Current.Session["empID"].ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.QALogBookID == 0)
                    {
                        IUMode = "I";

                       // var mxCode = db.QALogBookEntries.Max(s => s.QAControlNo);
                        int mxId = db.QALogBookEntries.Max(s => s.QALogBookID);
                        //int mxId = mxCode;
                        if (mst.QAControlNo == "" || mst.QAControlNo == null)
                        { mst.QAControlNo = "QA" + DateTime.Now.ToString("ddMMyy") + (mxId + 1).ToString("0000"); }
                        mst.LogBookNo = (mxId + 1).ToString("0000");
                        mst.EntryDate = DateTime.Now;
                        mst.LogBookEnteredBy = usrid;
                        db.QALogBookEntries.Add(mst);
                        db.SaveChanges();
                        MaxID = mst.QALogBookID.ToString();
                        MaxCode = mst.QAControlNo;
                        _adt.InsertAudit("frmLogBook", "QALogBookEntry", IUMode, mst.ProjectNo, mst.QALogBookID);
                    }
                    else
                    {
                        IUMode = "U";
                        db.QALogBookEntries.Attach(mst);
                        var entry = db.Entry(mst);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.EntryDate).IsModified = true;
                        entry.Property(e => e.BatchNo).IsModified = true;
                        entry.Property(e => e.MfgDate).IsModified = true;
                        entry.Property(e => e.ExpireDate).IsModified = true;
                        entry.Property(e => e.MicrobiologyStatus).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.LogBookEnteredBy).IsModified = false;
                        entry.Property(e => e.QAControlNo).IsModified = true;
                        entry.Property(e => e.LogBookNo).IsModified = false;
                        entry.Property(e => e.PoNo).IsModified = false;
                        entry.Property(e => e.PoDate).IsModified = false;
                        entry.Property(e => e.ActualManufacturerName).IsModified = true;
                        entry.Property(e => e.ActualManufacturerAddress).IsModified = true;
                        db.SaveChanges();

                        MaxID = mst.QALogBookID.ToString();
                        MaxCode = mst.QAControlNo;
                        _adt.InsertAudit("frmLogBook", "QALogBookEntry", IUMode, mst.ProjectNo, mst.QALogBookID);
                    }

                    var enteredBy = usrid;
                    //DateTime enteredate = DateTime.Now;

                    string itemDetails = "";
                    string status = "";
                    var qaLoogBookList = (from a in db.QALogBookEntries
                                          join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                          where a.ProjectNo == mst.ProjectNo
                                          select new
                                          {
                                              a.ItemTypeCode,
                                              b.ItemTypeName
                                          }).Distinct().ToList();

                    if (qaLoogBookList.Count() > 0)
                    {
                        foreach (var item in qaLoogBookList)
                        {
                            var itemTypeList = (from a in db.QALogBookEntries
                                                join b in db.ItemTypeInfoes on a.ItemTypeCode equals b.ItemTypeCode
                                                where a.ProjectNo == mst.ProjectNo
                                                && a.ItemTypeCode == item.ItemTypeCode
                                                select new
                                                {
                                                    b.ItemTypeName,
                                                    a.ItemName,
                                                    a.LogBookNo
                                                }).Count();

                            if (itemTypeList > 0)
                            {
                                if (itemDetails != "")
                                {
                                    itemDetails = itemDetails + ", " + item.ItemTypeName + ":" + itemTypeList;
                                }
                                else
                                {
                                    itemDetails = item.ItemTypeName + ":" + itemTypeList;
                                }
                            }
                        }
                    }

                    status = "Receive " + " " + itemDetails;
                    var minDate = db.QALogBookEntries.Where(x => x.ProjectNo == mst.ProjectNo).Min(s => s.EntryDate);
                    var maxDate = db.QALogBookEntries.Where(x => x.ProjectNo == mst.ProjectNo).Max(s => s.EntryDate);

                    _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, mst.QALogBookID);

                    return true;
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        return true;
                    }
                    return false;
                }
            }
        }

        public object GetLogbookList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allLogBookList = (from ql in db.QALogBookEntries
                                      join vp in db.VW_ProductInfo on ql.ProjectNo equals vp.ProjectNo
                                      join vr in db.VW_RequisitionDetails on ql.RequisitionNo equals vr.RequisitionNo
                                      join r in db.EmpProjectMappings on ql.ProjectNo equals r.ProjectNo
                                      where ql.ItemTypeCode == vr.ItemTypeCode && ql.ItemName == vr.ItemName
                                                                               && r.EmployeeID == empId
                                      select new
                                      {
                                          ql.QALogBookID,
                                          ql.ProjectNo,
                                          vp.GenericStrength,
                                          vp.DosageName,
                                          vp.Department,
                                          ql.BatchNo,
                                          ql.ExpireDate,
                                          ql.LogBookNo,
                                          ql.MfgDate,
                                          ql.MicrobiologyStatus,
                                          ql.QAControlNo,
                                          ql.RequisitionNo,
                                          ql.RequisitionDate,
                                          ql.PoNo,
                                          ql.PoDate,
                                          ql.EntryDate,
                                          ql.ItemName,
                                          ql.ItemTypeCode,
                                          vr.ItemTypeName,
                                          vr.Specification,
                                          vr.UnitMeasure,
                                          ql.ManufacturerName,
                                          ql.SupplierName,
                                          ql.LocalAgentName,
                                          ql.Remarks,
                                          ql.ReceiveQty,
                                          ql.ActualManufacturerName,
                                          ql.ActualManufacturerAddress

                                      }).Distinct().ToList().OrderByDescending(x => x.ProjectNo).ThenByDescending(x=>x.QAControlNo);
                return allLogBookList;
            }
        }
    }
}