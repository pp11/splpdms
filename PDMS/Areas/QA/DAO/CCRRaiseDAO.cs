using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.QA.DAO
{
    public class CCRRaiseDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var projList = (from t in db.QAItemResultChecks
                                join v in db.VW_ProductInfo on t.ProjectNo equals v.ProjectNo
                                join itm in db.ItemTypeInfoes on t.ItemTypeCode equals itm.ItemTypeCode
                                where t.ApprovalStatus == "Approved"
                                      && !(from x in db.QACcrRaises select x.QAControlNo).Contains(t.QAControlNo)
                                select new
                                {
                                    t.ProjectNo,
                                    v.GenericStrength,
                                    v.DosageName,
                                    v.Department,
                                    t.QAControlNo,
                                    t.ItemName,
                                    itm.ItemTypeCode,
                                    itm.ItemTypeName
                                }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return projList;
            }
        }

        public bool InsertOrUpdateCCRRaise(QACcrRaise mst, string formName, string deptName)
        {
            string usrid = HttpContext.Current.Session["empID"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.CcrRaiseID == 0)
                    {
                        IUMode = "I";

                        mst.CcrRaisedBy = usrid;
                        db.QACcrRaises.Add(mst);
                        db.SaveChanges();

                        MaxID = mst.CcrRaiseID.ToString();
                        MaxCode = mst.CcrRaiseID.ToString();

                        _adt.InsertAudit("frmCCRRaise", "QACcrRaise", IUMode, mst.ProjectNo, mst.CcrRaiseID);

                        var enteredBy = usrid;
                        DateTime enteredate = DateTime.Now;

                        var ccrCount = (from a in db.QACcrRaises
                                        where a.ProjectNo == mst.ProjectNo
                                        select a.QAControlNo).Distinct().Count();

                        var status = "CCR Raise " + "" + ccrCount + " " + "times for this Project";
                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, enteredate, enteredate, status, enteredBy, mst.CcrRaiseID);
                    }
                    else
                    {
                        IUMode = "U";

                        var updt = db.QACcrRaises.FirstOrDefault(x => x.CcrRaiseID == mst.CcrRaiseID);

                        if (updt != null)
                        {
                            updt.CcrNo = mst.CcrNo;
                            updt.CcrRaiseDate = mst.CcrRaiseDate;
                            updt.CcrApprovalDate = mst.CcrApprovalDate;
                            updt.Remarks = mst.Remarks;
                        }
                        db.SaveChanges();

                        MaxID = mst.CcrRaiseID.ToString();
                        MaxCode = mst.CcrRaiseID.ToString();

                        _adt.InsertAudit("frmCCRRaise", "QACcrRaise", IUMode, mst.ProjectNo, mst.CcrRaiseID);
                        var enteredBy = usrid;
                        DateTime enteredate = DateTime.Now;

                        var ccrCount = (from a in db.QACcrRaises
                                        where a.ProjectNo == mst.ProjectNo
                                        select a.QAControlNo).Distinct().Count();

                        var status = "CCR Raise " + "" + ccrCount + " " + "times for this Project";
                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, enteredate, enteredate, status, enteredBy, mst.CcrRaiseID);
                    }
                    return true;
                }
                catch
                {
                    return false;
                }
            }
        }

        public object GetCCRList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var projList = (from t in db.QACcrRaises
                                join v in db.VW_ProductInfo on t.ProjectNo equals v.ProjectNo
                                join itm in db.ItemTypeInfoes on t.ItemTypeCode equals itm.ItemTypeCode
                                select new
                                {
                                    t.CcrRaiseID,
                                    t.ProjectNo,
                                    v.GenericStrength,
                                    v.DosageName,
                                    v.Department,
                                    t.QAControlNo,
                                    t.ItemName,
                                    itm.ItemTypeCode,
                                    itm.ItemTypeName,
                                    t.CcrNo,
                                    t.CcrRaiseDate,
                                    t.CcrApprovalDate,
                                    t.Remarks
                                }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return projList;
            }
        }
    }
}