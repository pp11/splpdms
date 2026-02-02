using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.QA.DAO
{
    public class QAResultCheckDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        #region QA Check RM Status

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var projList = (from t in db.VW_ProductInfo
                                join u in db.AdlRmItemAnalysis on t.ProjectNo equals u.ProjectNo
                                join itm in db.ItemTypeInfoes on u.ItemTypeCode equals itm.ItemTypeCode
                                join xt in db.QALogBookEntries on u.QAControlNo equals xt.QAControlNo into gj
                                from x in gj.DefaultIfEmpty()
                                where !(db.QAItemResultChecks.Select(d => d.QAControlNo)).Contains(u.QAControlNo)
                                select new
                                {
                                    t.ProjectNo,
                                    t.GenericStrength,
                                    t.DosageName,
                                    t.Department,
                                    u.QAControlNo,
                                    u.ItemTypeCode,
                                    u.ItemName,
                                    u.Result,
                                    u.QAShareDate,
                                    itm.ItemTypeName,
                                    ManufacturerName = (x == null ? string.Empty : x.ManufacturerName),
                                    SupplierName = (x == null ? string.Empty : x.SupplierName),
                                    LocalAgentName = (x == null ? string.Empty : x.LocalAgentName),
                                    BatchNo = (x == null ? string.Empty : x.BatchNo)
                                }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return projList;
            }
        }

        public bool InsertOrUpdateQAResult(QAItemResultCheck mst, string formName, string deptName)
        {
            string usrid = HttpContext.Current.Session["empID"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.ResultCheckID == 0)
                    {
                        IUMode = "I";

                        mst.AnalysisBy = usrid;
                        db.QAItemResultChecks.Add(mst);
                        db.SaveChanges();
                        MaxID = mst.ResultCheckID.ToString();
                        MaxCode = mst.ResultCheckID.ToString();
                        _adt.InsertAudit("frmQACheckRM", "QAItemResultCheck", IUMode, mst.ProjectNo, mst.ResultCheckID);

                        var enteredBy = usrid;
                        DateTime enteredate = DateTime.Now;
                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, enteredate, enteredate, mst.QAResult, enteredBy, mst.ResultCheckID);
                    }
                    else
                    {
                        IUMode = "U";

                        var updt = db.QAItemResultChecks.FirstOrDefault(x => x.ResultCheckID == mst.ResultCheckID);

                        if (updt != null)
                        {
                            updt.QAResult = mst.QAResult;
                            updt.ResultShareDate = mst.ResultShareDate;
                            updt.Remarks = mst.Remarks;
                        }
                        db.SaveChanges();

                        MaxID = mst.ResultCheckID.ToString();
                        MaxCode = mst.ResultCheckID.ToString();
                        _adt.InsertAudit("frmQACheckRM", "QAItemResultCheck", IUMode, mst.ProjectNo, mst.ResultCheckID);

                        var enteredBy = usrid;
                        DateTime enteredate = DateTime.Now;
                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, enteredate, enteredate, mst.QAResult, enteredBy, mst.ResultCheckID);
                    }
                    return true;
                }
                catch
                {
                    return false;
                }
            }
        }

        public object GetQACheckList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var projList = (from t in db.VW_ProductInfo
                                join u in db.AdlRmItemAnalysis on t.ProjectNo equals u.ProjectNo
                                join q in db.QAItemResultChecks on u.QAControlNo equals q.QAControlNo
                                join itm in db.ItemTypeInfoes on u.ItemTypeCode equals itm.ItemTypeCode
                                join xt in db.QALogBookEntries on u.QAControlNo equals xt.QAControlNo into gj
                                from x in gj.DefaultIfEmpty()
                                where q.CheckedStatus == null
                                select new
                                {
                                    t.ProjectNo,
                                    t.GenericStrength,
                                    t.DosageName,
                                    t.Department,
                                    u.QAControlNo,
                                    u.ItemTypeCode,
                                    u.ItemName,
                                    u.Result,
                                    u.QAShareDate,
                                    itm.ItemTypeName,
                                    ManufacturerName = (x == null ? string.Empty : x.ManufacturerName),
                                    SupplierName = (x == null ? string.Empty : x.SupplierName),
                                    LocalAgentName = (x == null ? string.Empty : x.LocalAgentName),
                                    BatchNo = (x == null ? string.Empty : x.BatchNo),
                                    q.QAResult,
                                    q.ResultShareDate,
                                    q.ResultCheckID,
                                    q.Remarks
                                }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return projList;
            }
        }

        #endregion QA Check RM Status

        #region Update Checking Status

        public object PendingCheckedList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var projList = (from t in db.VW_ProductInfo
                                join u in db.AdlRmItemAnalysis on t.ProjectNo equals u.ProjectNo
                                join q in db.QAItemResultChecks on u.QAControlNo equals q.QAControlNo
                                join itm in db.ItemTypeInfoes on u.ItemTypeCode equals itm.ItemTypeCode
                                join xt in db.QALogBookEntries on u.QAControlNo equals xt.QAControlNo into gj
                                from x in gj.DefaultIfEmpty()
                                where q.QAResult != null && q.CheckedStatus == null
                                select new
                                {
                                    t.ProjectNo,
                                    t.GenericStrength,
                                    t.DosageName,
                                    t.Department,
                                    u.QAControlNo,
                                    u.ItemTypeCode,
                                    u.ItemName,
                                    u.Result,
                                    u.QAShareDate,
                                    itm.ItemTypeName,
                                    ManufacturerName = (x == null ? string.Empty : x.ManufacturerName),
                                    SupplierName = (x == null ? string.Empty : x.SupplierName),
                                    LocalAgentName = (x == null ? string.Empty : x.LocalAgentName),
                                    BatchNo = (x == null ? string.Empty : x.BatchNo),
                                    q.QAResult,
                                    q.ResultShareDate,
                                    q.ResultCheckID,
                                    //q.Remarks,
                                }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return projList;
            }
        }

        public bool InsertOrUpdateCheckedStatus(QAItemResultCheck mst, string formName, string deptName)
        {
            string usrid = HttpContext.Current.Session["empID"].ToString();
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    IUMode = "I";

                    var sv = (from t in db.QAItemResultChecks
                              where t.ResultCheckID == mst.ResultCheckID
                              select t).FirstOrDefault();

                    sv.CheckedStatus = mst.CheckedStatus;
                    sv.CheckedBy = usrid;
                    sv.CheckedDate = DateTime.Now;
                    sv.CheckedRemarks = mst.CheckedRemarks;

                    db.SaveChanges();

                    MaxID = mst.ResultCheckID.ToString();
                    MaxCode = mst.ResultCheckID.ToString();
                    _adt.InsertAudit("frmQACheckRM", "QAItemResultCheck", IUMode, mst.ProjectNo, mst.ResultCheckID);

                    var enteredBy = usrid;
                    DateTime enteredate = DateTime.Now;
                    _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, enteredate, enteredate, mst.CheckedStatus, enteredBy, mst.ResultCheckID);

                    return true;
                }
                catch
                {
                    return false;
                }
            }
        }

        public object UpdateCheckedList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var projList = (from t in db.VW_ProductInfo
                                join u in db.AdlRmItemAnalysis on t.ProjectNo equals u.ProjectNo
                                join q in db.QAItemResultChecks on u.QAControlNo equals q.QAControlNo
                                join itm in db.ItemTypeInfoes on u.ItemTypeCode equals itm.ItemTypeCode
                                join xt in db.QALogBookEntries on u.QAControlNo equals xt.QAControlNo into gj
                                from x in gj.DefaultIfEmpty()
                                where q.CheckedStatus == "Approved" && q.ApprovalStatus == null
                                select new
                                {
                                    t.ProjectNo,
                                    t.GenericStrength,
                                    t.DosageName,
                                    t.Department,
                                    u.QAControlNo,
                                    u.ItemTypeCode,
                                    u.ItemName,
                                    u.Result,
                                    u.QAShareDate,
                                    itm.ItemTypeName,
                                    ManufacturerName = (x == null ? string.Empty : x.ManufacturerName),
                                    SupplierName = (x == null ? string.Empty : x.SupplierName),
                                    LocalAgentName = (x == null ? string.Empty : x.LocalAgentName),
                                    BatchNo = (x == null ? string.Empty : x.BatchNo),
                                    q.QAResult,
                                    q.ResultShareDate,
                                    q.ResultCheckID,
                                    q.CheckedRemarks,
                                    q.CheckedStatus,
                                    q.CheckedDate
                                }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo).ThenByDescending(x => x.QAControlNo);

                return projList;
            }
        }

        #endregion Update Checking Status

        #region Update Approval Status

        public bool InsertOrUpdateApprovalStatus(QAItemResultCheck mst, string formName, string deptName)
        {
            string usrid = HttpContext.Current.Session["empID"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    IUMode = "I";

                    var sv = (from t in db.QAItemResultChecks
                              where t.ResultCheckID == mst.ResultCheckID
                              select t).FirstOrDefault();

                    sv.ApprovalStatus = mst.ApprovalStatus;
                    sv.ApprovedBy = usrid;
                    sv.ApprovedDate = DateTime.Now;
                    sv.ApprovedRemarks = mst.ApprovedRemarks;

                    db.SaveChanges();

                    MaxID = mst.ResultCheckID.ToString();
                    MaxCode = mst.ResultCheckID.ToString();
                    _adt.InsertAudit("frmQAApprovedStatus", "QAItemResultCheck", IUMode, mst.ProjectNo, mst.ResultCheckID);

                    var enteredBy = usrid;
                    DateTime enteredate = DateTime.Now;
                    _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, enteredate, enteredate, mst.ApprovalStatus, enteredBy, mst.ResultCheckID);

                    return true;
                }
                catch
                {
                    return false;
                }
            }
        }

        public object UpdateApprovalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var projList = (from t in db.VW_ProductInfo
                                join u in db.AdlRmItemAnalysis on t.ProjectNo equals u.ProjectNo
                                join q in db.QAItemResultChecks on u.QAControlNo equals q.QAControlNo
                                join itm in db.ItemTypeInfoes on u.ItemTypeCode equals itm.ItemTypeCode
                                join xt in db.QALogBookEntries on u.QAControlNo equals xt.QAControlNo into gj
                                from x in gj.DefaultIfEmpty()
                                where q.CheckedStatus == "Approved" && q.ApprovalStatus == "Approved"
                                select new
                                {
                                    t.ProjectNo,
                                    t.GenericStrength,
                                    t.DosageName,
                                    t.Department,
                                    u.QAControlNo,
                                    u.ItemTypeCode,
                                    u.ItemName,
                                    u.Result,
                                    u.QAShareDate,
                                    itm.ItemTypeName,
                                    ManufacturerName = (x == null ? string.Empty : x.ManufacturerName),
                                    SupplierName = (x == null ? string.Empty : x.SupplierName),
                                    LocalAgentName = (x == null ? string.Empty : x.LocalAgentName),
                                    BatchNo = (x == null ? string.Empty : x.BatchNo),
                                    q.QAResult,
                                    q.ResultShareDate,
                                    q.ResultCheckID,
                                    q.ApprovedRemarks,
                                    q.ApprovalStatus,
                                    q.ApprovedDate
                                }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo).ThenByDescending(x => x.QAControlNo);

                return projList;
            }
        }

        #endregion Update Approval Status
    }
}