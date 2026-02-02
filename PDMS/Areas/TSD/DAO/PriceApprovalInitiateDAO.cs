using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class PriceApprovalInitiateDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from t in db.TsdCSMsts
                            join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            where (from dt in db.TsdCSDtls where dt.CSMstID == t.CSMstID && dt.TsdStatus == "Yes" && dt.AdlStatus == "Yes" select dt.CSMstID).Contains(t.CSMstID)
                                &&
                                !(from u in db.TSDReqPriceApprovalMsts
                                  where u.RequisitionNo == t.RequisitionNo
                                  select u.ItemName).Contains(t.ItemName)
                                  && r.EmployeeID == empId
                            select new
                            {
                                x.ProjectNo,
                                x.GenericStrength,
                                x.DosageName,
                                x.Department
                            }).Distinct().ToList();

                return list;
            }
        }

        public object GetRequisitionList(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from t in db.TsdCSMsts
                                //join xd in db.ItemTypeInfoes on t.ItemTypeCode equals xd.ItemTypeCode
                            join xd in db.VW_RequisitionDetails on t.RequisitionNo equals xd.RequisitionNo
                            where t.ProjectNo == projNo && t.ItemTypeCode == xd.ItemTypeCode && t.ItemName == xd.ItemName
                            && (from dt in db.TsdCSDtls where dt.CSMstID == t.CSMstID && dt.TsdStatus == "Yes" && dt.AdlStatus == "Yes" select dt.CSMstID).Contains(t.CSMstID)
                            && !(from u in db.TSDReqPriceApprovalMsts
                                 where u.ProjectNo == projNo && u.RequisitionNo == t.RequisitionNo
                                 select u.ItemName).Contains(t.ItemName)

                            select new
                            {
                                t.FinalizeNo,
                                t.FinalizeDate,
                                t.RequisitionNo,
                                t.RequisitionDate,
                                t.UnitMeasure,
                                t.MOQ,
                                t.Qty,
                                xd.Specification,
                                t.ItemName,
                                t.ItemTypeCode,
                                xd.ItemTypeName
                            }).ToList();

                return list;
            }
        }

        //public object GetItemList(string projNo, string reqNo)
        //{
        //    using (PDMSEntities db = new PDMSEntities())
        //    {
        //        var list = (from cm in db.TsdCSMsts
        //                    join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
        //                    join itm in db.ItemTypeInfoes on cm.ItemTypeCode equals itm.ItemTypeCode
        //                    where cd.TsdStatus == "Yes" && cd.AdlStatus == "Yes"
        //                    && !(from u in db.TSDReqPriceApprovalMsts
        //                         where u.ProjectNo == projNo && u.RequisitionNo == reqNo
        //                         select u.ItemName).Contains(cm.ItemName)
        //                    select new
        //                    {
        //                        cm.ItemName,
        //                        itm.ItemTypeName,
        //                        cm.MOQ,
        //                        cm.Qty,
        //                        cd.AdlComments,
        //                        cd.TsdComments
        //                    }).ToList();
        //        return list;
        //    }
        //}

        public bool SaveData(TSDReqPriceApprovalMst mst, string formName, string deptName)
        {
            string usrid = HttpContext.Current.Session["empID"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.ReqPriceApprovalMstID == 0)
                    {
                        IUMode = "I";

                        mst.PreparedBy = usrid;
                        mst.PreparedDate = DateTime.Now;

                        db.TSDReqPriceApprovalMsts.Add(mst);
                        db.SaveChanges();

                        MaxID = mst.ReqPriceApprovalMstID.ToString();
                        MaxCode = mst.ReqPriceApprovalMstID.ToString();
                        _adt.InsertAudit("frmPriceApprvInit", "TSDReqPriceApprovalMst", IUMode, mst.ProjectNo, mst.ReqPriceApprovalMstID);

                        // Start Activity Status Info
                        var minDate = db.TSDReqPriceApprovalMsts.Where(x => x.ProjectNo == mst.ProjectNo).Min(s => s.PreparedDate);
                        var maxDate = db.TSDReqPriceApprovalMsts.Where(x => x.ProjectNo == mst.ProjectNo).Max(s => s.PreparedDate);
                        int CSstatus = db.TSDReqPriceApprovalMsts.Where(x => x.ProjectNo == mst.ProjectNo).Count();
                        int PriceApprovalstatus = db.TsdCSMsts.Where(x => x.ProjectNo == mst.ProjectNo).Count();
                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, minDate, maxDate, CSstatus + " Item(s) comparative statement complete, " + PriceApprovalstatus + "Item(s) price initiation complete", usrid, mst.ReqPriceApprovalMstID);
                        //End Activity Status Info
                    }
                    else
                    {
                        IUMode = "U";

                        db.TSDReqPriceApprovalMsts.Attach(mst);

                        var entry = db.Entry(mst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.UnitPrice).IsModified = true;
                        entry.Property(e => e.UnitMeasure).IsModified = false;
                        entry.Property(e => e.PreparedBy).IsModified = false;
                        entry.Property(e => e.PreparedDate).IsModified = false;

                        db.SaveChanges();

                        MaxID = mst.ReqPriceApprovalMstID.ToString();
                        MaxCode = mst.ReqPriceApprovalMstID.ToString();
                        _adt.InsertAudit("frmPriceApprvInit", "TSDReqPriceApprovalMst", IUMode, mst.ProjectNo, mst.ReqPriceApprovalMstID);
                    }
                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }

        public object GetPriceList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from t in db.TSDReqPriceApprovalMsts
                                //join xd in db.ItemTypeInfoes on t.ItemTypeCode equals xd.ItemTypeCode
                            join xd in db.VW_RequisitionDetails on t.RequisitionNo equals xd.RequisitionNo
                            join u in db.VW_ProductInfo on t.ProjectNo equals u.ProjectNo
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            join x in db.TSDReqPriceApprovalDtls on t.ReqPriceApprovalMstID equals x.ReqPriceApprovalMstID into reqPriceApprGrp
                            from x in reqPriceApprGrp.DefaultIfEmpty()
                            where
                                //!(from x in db.TSDReqPriceApprovalDtls select x.ReqPriceApprovalMstID).Contains(t.ReqPriceApprovalMstID)
                                //  &&
                                r.EmployeeID == empId && t.ItemTypeCode == xd.ItemTypeCode && t.ItemName == xd.ItemName
                            select new
                            {
                                t.ReqPriceApprovalMstID,
                                u.ProjectNo,
                                u.GenericStrength,
                                u.DosageName,
                                u.Department,
                                t.FinalizeNo,
                                t.FinalizeDate,
                                t.RequisitionNo,
                                t.Remarks,
                                t.RequisitionDate,
                                t.UnitMeasure,
                                t.MOQ,
                                t.Qty,
                                t.ItemName,
                                t.ItemTypeCode,
                                xd.ItemTypeName,
                                xd.Specification,
                                t.UnitPrice,
                                ReqPriceApprovalDtlID = (int?)x.ReqPriceApprovalDtlID,
                                t.Currency
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}