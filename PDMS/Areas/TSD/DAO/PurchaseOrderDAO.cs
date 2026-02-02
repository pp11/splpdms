using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Data.Entity.Validation;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class PurchaseOrderDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForPurchaseOrder()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProject = (from am in db.TSDReqPriceApprovalMsts
                                  join ad in db.TSDReqPriceApprovalDtls on am.ReqPriceApprovalMstID equals ad.ReqPriceApprovalMstID
                                  join vp in db.VW_ProductProposal on am.ProjectNo equals vp.ProjectNo
                                  join cm in db.TsdCSMsts on am.FinalizeNo equals cm.FinalizeNo
                                  join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                  join r in db.EmpProjectMappings on am.ProjectNo equals r.ProjectNo
                                  where ad.ApprovalStatus == "Approved"
                                  && !(from pm in db.PoMsts
                                       where pm.ManufacturerName == cd.ManufacturerName
             && pm.LocalAgentName == cd.LocalAgentName && pm.SupplierName == cd.SupplierName
                                       select pm.FinalizeNo).Contains(am.FinalizeNo)
                                        && r.EmployeeID == empId
                                        && cd.AdlStatus == "Yes" && cd.TsdStatus == "Yes"
                                  select new
                                  {
                                      am.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department
                                  }).Distinct().ToList();
                return allProject;
            }
        }

        public object GetFinalRequisitionInfoByProjectNo(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllRequisition = (from am in db.TSDReqPriceApprovalMsts
                                      join ad in db.TSDReqPriceApprovalDtls on am.ReqPriceApprovalMstID equals ad.ReqPriceApprovalMstID
                                      join vr in db.VW_RequisitionDetails on am.RequisitionNo equals vr.RequisitionNo
                                      join cm in db.TsdCSMsts on am.FinalizeNo equals cm.FinalizeNo
                                      join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                      where ad.ApprovalStatus == "Approved" && am.ProjectNo == projectNo && am.RequisitionNo == cm.RequisitionNo
                                            && am.ItemTypeCode == cm.ItemTypeCode && am.ItemName == cm.ItemName
                                      && !(from pm in db.PoMsts
                                           where pm.ManufacturerName == cd.ManufacturerName
                 && pm.LocalAgentName == cd.LocalAgentName && pm.SupplierName == cd.SupplierName
                                           select pm.FinalizeNo).Contains(am.FinalizeNo)
                                      && cd.AdlStatus == "Yes" && cd.TsdStatus == "Yes"
                                      select new
                                      {
                                          vr.RequisitionNo,
                                          vr.RequisitionDate,
                                          vr.DepartmentName,
                                          am.FinalizeNo,
                                          am.FinalizeDate,
                                          cd.ManufacturerName,
                                          cd.SupplierName,
                                          cd.LocalAgentName
                                      }).Distinct().ToList();
                return AllRequisition;
            }
        }

        public object GetPRDtlInfo(string FinalizeNo, string ManufacturerName, string SupplierName, string LocalAgentName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allItem = (from am in db.TSDReqPriceApprovalMsts
                               join ad in db.TSDReqPriceApprovalDtls on am.ReqPriceApprovalMstID equals ad.ReqPriceApprovalMstID
                               join vr in db.VW_RequisitionDetails on am.RequisitionNo equals vr.RequisitionNo
                               join cm in db.TsdCSMsts on am.FinalizeNo equals cm.FinalizeNo
                               join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID

                               where ad.ApprovalStatus == "Approved" && vr.ItemTypeCode == am.ItemTypeCode && vr.ItemName == am.ItemName && am.FinalizeNo == FinalizeNo
                                     && cd.ManufacturerName == ManufacturerName && cd.SupplierName == SupplierName && cd.LocalAgentName == LocalAgentName
                               select new
                               {
                                   vr.ItemTypeCode,
                                   vr.ItemName,
                                   vr.ItemTypeName,
                                   vr.Specification,
                                   vr.UnitMeasure,
                                   am.UnitPrice,
                                   am.MOQ,
                                   am.Qty,
                                   Amount = am.UnitPrice * am.Qty,
                                   NoOfBatch = vr.NoOfBactch,
                                   vr.QtyPerBatch,
                                   vr.SapPrDate,
                                   vr.SapPrNo
                               }).Distinct().ToList();
                return allItem;
            }
        }

        public bool InsertOrUpdatePurchaseOrder(PoMst poMst, List<PoDtl> poDtlDb, string formName, string deptName)
        {
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";

            if (poMst.PoMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        // var mxCode = obj.PoMsts.Max(s => s.PoNo);
                        // int mxId = Convert.ToInt32(mxCode ?? "0");
                        int mxId = obj.PoMsts.Select(s => s.PoNo).Count();
                        poMst.PoNo = "PO" + DateTime.Now.ToString("yyMM") + (mxId + 1).ToString("0000");
                        poMst.PoDate = DateTime.Now;
                        obj.PoMsts.Add(poMst);
                        obj.SaveChanges();

                        MaxID = poMst.PoMstID.ToString();
                        MaxCode = poMst.PoNo;
                        _adt.InsertAudit("frmPurchaseOrder", "PoMsts", IUMode,
                            poMst.ProjectNo, poMst.PoMstID);

                        isTrue = true;
                    }
                    catch (DbEntityValidationException ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
                        }
                        else
                        {
                            isTrue = false;
                        }
                    }
                }
            }
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.PoMsts.Attach(poMst);

                        var entry = db.Entry(poMst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ProcurementType).IsModified = true;
                        entry.Property(e => e.ProjectNo).IsModified = false;
                        entry.Property(e => e.PoDate).IsModified = false;
                        entry.Property(e => e.PaymentMode).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.FinalizeDate).IsModified = false;

                        db.SaveChanges();

                        MaxID = poMst.PoMstID.ToString();
                        MaxCode = poMst.PoNo;
                        _adt.InsertAudit("frmPurchaseOrder", "PoMsts", IUMode,
                            poMst.ProjectNo, poMst.PoMstID);
                        isTrue = true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
                        }
                        else
                        {
                            isTrue = false;
                        }
                    }
                }
            }

            if (isTrue)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        var del = (from y in db.PoDtls
                                   where y.PoMstID == poMst.PoMstID
                                   select y).ToList();

                        if (del.Count > 0)
                        {
                            db.PoDtls.RemoveRange(del);
                            db.SaveChanges();
                        }
                        if (poDtlDb != null)
                        {
                            foreach (var poDtl in poDtlDb)
                            {
                                poDtl.PoMstID = poMst.PoMstID;
                                db.PoDtls.Add(poDtl);
                                db.SaveChanges();

                                var minDate = db.PoMsts.Where(x => x.ProjectNo == poMst.ProjectNo).Min(s => s.PoDate);
                                var maxDate = db.PoMsts.Where(x => x.ProjectNo == poMst.ProjectNo).Max(s => s.PoDate);

                                int requisitionStatus = (from a in db.VW_RequisitionDetails
                                                         where a.ProjectNo == poMst.ProjectNo
                                                         select a.Reqid).Count();

                                var poStatus = (from a in db.PoMsts
                                                join b in db.PoDtls on a.PoMstID equals b.PoMstID
                                                where a.ProjectNo == poMst.ProjectNo
                                                select b.PoDtlID).Count();

                                _adt.InsertActivityStatus(poMst.ProjectNo, "", formName, deptName, minDate, maxDate, requisitionStatus + " Item(s) purchase requisition raise, " + poStatus + "  Item(s) purchase order complete", userId.ToString(), poMst.PoMstID);
                                //End Activity Status Info
                            }
                        }
                        isTrue = true;
                    }
                    catch (Exception)
                    {
                        isTrue = false;
                    }
                }
            }

            return isTrue;
        }

        //public object GetComparativeStatementList()
        //{
        //    using (PDMSEntities db = new PDMSEntities())
        //    {
        //        string dptShortName = HttpContext.Current.Session["DPTShortName"].ToString();
        //        var AllProject = (from cm in db.TsdCSMsts
        //                          join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
        //                          join vr in db.VW_RequisitionDetails on cm.RequisitionNo equals vr.RequisitionNo
        //                          join vp in db.VW_ProductProposal on cm.ProjectNo equals vp.ProjectNo
        //                          where cm.ItemTypeCode == vr.ItemTypeCode && cd.AdlStatus != null && cd.TsdStatus == null
        //                          //!(from pm in db.TSDReqPriceApprovalMsts
        //                          //                                        where cm.RequisitionNo == pm.RequisitionNo && cm.ItemTypeCode == pm.ItemTypeCode && cm.ItemName == pm.ItemName
        //                          //                                        select pm.ItemName).Contains(cm.ItemName)
        //                          select new
        //                          {
        //                              cm.CSMstID,
        //                              cm.ProjectNo,
        //                              cm.RequisitionNo,
        //                              cm.RequisitionDate,
        //                              cm.FinalizeNo,
        //                              cm.FinalizeDate,
        //                              cm.MOQ,
        //                              cm.Qty,
        //                              cm.Remarks,
        //                              cm.ItemTypeCode,
        //                              cm.ItemName,
        //                              vr.ItemTypeName,
        //                              vr.Specification,
        //                              vp.GenericStrength,
        //                              vp.DosageName,
        //                              DptShortName = dptShortName
        //                          }).Distinct().ToList();
        //        return AllProject;
        //    }
        //}

        //public object GetCSDtlInfoByCsMstId(string csMstId)
        //{
        //    using (PDMSEntities db = new PDMSEntities())
        //    {
        //        int intQuotationMstId = Convert.ToInt32(csMstId);
        //        var AllQuotationDtl = (from cm in db.TsdCSMsts
        //                               join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
        //                               where cd.CSMstID == intQuotationMstId
        //                               select new
        //                               {
        //                                   cd.SupplierName,
        //                                   cd.ManufacturerName,
        //                                   cd.LocalAgentName,
        //                                   cd.AdlStatus,
        //                                   cd.AdlComments,
        //                                   cd.TsdStatus,
        //                                   cd.TsdComments
        //                               }).Distinct().ToList();
        //        return AllQuotationDtl;
        //    }
        //}

        public object GetPurchaseOrderList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProject = (from pm in db.PoMsts
                                  join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                                  join vp in db.VW_ProductProposal on pm.ProjectNo equals vp.ProjectNo
                                  join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                                  join r in db.EmpProjectMappings on pm.ProjectNo equals r.ProjectNo
                                  where r.EmployeeID == empId
                                  //                     where !(from pm in db.PoMsts
                                  //                          where pm.ManufacturerName == cd.ManufacturerName
                                  //&& pm.LocalAgentName == cd.LocalAgentName && pm.SupplierName == cd.SupplierName
                                  //                          select pm.FinalizeNo).Contains(am.FinalizeNo)
                                  select new
                                  {
                                      pm.PoMstID,
                                      pm.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department,
                                      vr.RequisitionNo,
                                      vr.RequisitionDate,
                                      vr.DepartmentName,
                                      pm.FinalizeNo,
                                      pm.FinalizeDate,
                                      pm.PoNo,
                                      pm.PoDate,
                                      pm.ManufacturerName,
                                      pm.SupplierName,
                                      pm.LocalAgentName,
                                      pm.CountryOfOrigin,
                                      pm.ProcurementType,
                                      pm.SCMShareDate,
                                      pm.PaymentMode,
                                      pm.TotalAmount,
                                      pm.Remarks
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProject;
            }
        }

        public object GetPurchaseOrderDtlList(string poMstID)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intPoMstID = Convert.ToInt32(poMstID);

                var allProject = (from pm in db.PoMsts
                                  join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                                  //join vp in db.VW_ProductProposal on pm.ProjectNo equals vp.ProjectNo
                                  join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                                  where pm.PoMstID == intPoMstID && pd.ItemTypeCode == vr.ItemTypeCode && pd.ItemName == vr.ItemName
                                  //join vp in db.VW_ProductProposal on pm.ProjectNo equals vp.ProjectNo
                                  //join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                                  //                     where !(from pm in db.PoMsts
                                  //                          where pm.ManufacturerName == cd.ManufacturerName
                                  //&& pm.LocalAgentName == cd.LocalAgentName && pm.SupplierName == cd.SupplierName
                                  //                          select pm.FinalizeNo).Contains(am.FinalizeNo)
                                  select new
                                  {
                                      pd.ItemTypeCode,
                                      pd.ItemName,
                                      vr.ItemTypeName,
                                      vr.Specification,
                                      pd.UnitMeasure,
                                      pd.UnitPrice,
                                      pd.MOQ,
                                      pd.Qty,
                                      pd.NoOfBatch,
                                      Amount = pd.UnitPrice * pd.Qty,
                                      pd.QtyPerBatch,
                                      pd.SapPrNo,
                                      pd.SapPrDate,
                                      pd.SapPoNo,
                                      pd.SapPoDate,
                                      pd.TentativeDeliveryDate,
                                      pd.Remarks
                                  }).Distinct().ToList();
                return allProject;
            }
        }
    }
}