using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Data.Entity.Validation;
using System.Globalization;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class ComparativeStatementDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForComparativeStatement()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProject = (from qm in db.TSDQuotationMsts
                                  join vp in db.VW_ProductInfo on qm.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on qm.ProjectNo equals r.ProjectNo
                                  where !(from cm in db.TsdCSMsts
                                          where qm.RequisitionNo == cm.RequisitionNo && qm.ItemTypeCode == cm.ItemTypeCode && qm.ItemName == cm.ItemName
                                          select cm.RequisitionNo).Contains(qm.RequisitionNo)
                                        && r.EmployeeID == empId
                                  //where !(from cm in db.TsdCSMsts
                                  //        join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                  //        where qm.RequisitionNo == cm.RequisitionNo && qm.ItemTypeCode == cm.ItemTypeCode && qm.ItemName == cm.ItemName
                                  //         && cd.TsdStatus != null
                                  //        select cm.RequisitionNo).Contains(qm.RequisitionNo)
                                  select new
                                  {
                                      qm.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProject;
            }
        }

        public object GetRequisitionInfoByProjectNo(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllRequisition = (from qm in db.TSDQuotationMsts
                                      join vr in db.VW_RequisitionDetails on qm.RequisitionNo equals vr.RequisitionNo
                                      where qm.ProjectNo == projectNo
                                        && !(from cm in db.TsdCSMsts
                                             join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                             where qm.ProjectNo == cm.ProjectNo && qm.ItemTypeCode == cm.ItemTypeCode && qm.ItemName == cm.ItemName
                                             //&& cd.TsdStatus != null
                                             select cm.RequisitionNo).Contains(qm.RequisitionNo)
                                      select new
                                      {
                                          vr.RequisitionNo,
                                          vr.RequisitionDate,
                                          vr.DepartmentName,
                                          qm.FinalizeNo,
                                          qm.FinalizeDate
                                      }).Distinct().ToList();
                return AllRequisition;
            }
        }

        public object GetItemDtlInfoByRequisitionNo(string requisitionNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string dptShortName = HttpContext.Current.Session["DPTShortName"].ToString();

                var allItem = (from qm in db.TSDQuotationMsts
                               join vr in db.VW_RequisitionDetails on new { qm.RequisitionNo, qm.ItemTypeCode, qm.ItemName } equals new { vr.RequisitionNo, vr.ItemTypeCode, vr.ItemName }
                               where qm.RequisitionNo == requisitionNo
                                              && !(from cm in db.TsdCSMsts
                                                   join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                                   where qm.RequisitionNo == cm.RequisitionNo && qm.ItemTypeCode == cm.ItemTypeCode && qm.ItemName == cm.ItemName
                                                   //&& cd.TsdStatus != null
                                                   select cm.RequisitionNo).Contains(qm.RequisitionNo)
                               select new
                               {
                                   qm.QuotationMstID,
                                   vr.ItemTypeCode,
                                   vr.ItemName,
                                   vr.ItemTypeName,
                                   vr.Specification,
                                   qm.UnitMeasure,
                                   qm.MOQ,
                                   qm.Qty,
                                   DptShortName = dptShortName
                               }).Distinct().ToList();
                return allItem;
            }
        }

        public object GetQuotationDtlInfoByQuotationMstID(string quotationMstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intQuotationMstId = Convert.ToInt32(quotationMstId);
                var allQuotation = (from qm in db.TSDQuotationMsts
                                    join qd in db.TSDQuotationDtls on qm.QuotationMstID equals qd.QuotationMstID
                                    where qd.QuotationMstID == intQuotationMstId
                                    select new
                                    {
                                        qd.SupplierName,
                                        qd.ManufacturerName,
                                        qd.LocalAgentName
                                    }).Distinct().ToList();
                return allQuotation;
            }
        }

        public bool InsertOrUpdateComparativeStatement(TsdCSMst tsdCSMstDb, List<TsdCSDtl> tsdCSDtlDb, string formName, string deptName)
        {
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string stringUserId = userId.ToString();
            IUMode = "I";

            if (tsdCSMstDb.CSMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.TsdCSMsts.Add(tsdCSMstDb);
                        obj.SaveChanges();

                        MaxID = tsdCSMstDb.CSMstID.ToString();
                        //MaxCode = tsdQuotationMstDb.FinalizeNo;
                        _adt.InsertAudit("frmComparativeStatement", "TsdCSMsts", IUMode,
                            tsdCSMstDb.ProjectNo, tsdCSMstDb.CSMstID);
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
                        db.TsdCSMsts.Attach(tsdCSMstDb);

                        var entry = db.Entry(tsdCSMstDb);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.FinalizeDate).IsModified = false;
                        entry.Property(e => e.Qty).IsModified = false;
                        entry.Property(e => e.MOQ).IsModified = false;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.UnitMeasure).IsModified = false;

                        db.SaveChanges();

                        //MaxCode = tsdQuotationMstDb.ProposalNo;
                        MaxID = tsdCSMstDb.CSMstID.ToString();
                        //MaxCode = tsdQuotationMstDb.FinalizeNo;
                        _adt.InsertAudit("frmComparativeStatement", "TsdCSMsts", IUMode,
                            tsdCSMstDb.ProjectNo, tsdCSMstDb.CSMstID);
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
                        var del = (from y in db.TsdCSDtls
                                   where y.CSMstID == tsdCSMstDb.CSMstID
                                   select y).ToList();

                        if (del.Count > 0)
                        {
                            db.TsdCSDtls.RemoveRange(del);
                            db.SaveChanges();
                        }

                        if (tsdCSDtlDb != null)
                        {
                            foreach (var tsdcsDtl in tsdCSDtlDb)
                            {
                                tsdcsDtl.CSMstID =
                                tsdCSMstDb.CSMstID;
                                if (string.IsNullOrEmpty(tsdcsDtl.TsdCommentsDate) && !string.IsNullOrEmpty(tsdcsDtl.TsdStatus))
                                {
                                    tsdcsDtl.TsdCommentsDate = DateTime.Today.ToString("dd/MM/yyyy");
                                }

                                db.TsdCSDtls.Add(tsdcsDtl);
                                db.SaveChanges();

                                // Start Activity Status Info

                                var vProjectNo = (from a in db.TsdCSMsts
                                                  join b in db.TsdCSDtls on a.CSMstID equals b.CSMstID
                                                  where b.CSMstID == tsdCSMstDb.CSMstID
                                                  select new { a.ProjectNo }).FirstOrDefault();

                                String projectNo = vProjectNo.ProjectNo;

                                var quotationReceive = (from a in db.TSDQuotationMsts
                                                         join b in db.TSDQuotationDtls on a.QuotationMstID equals b.QuotationMstID
                                                         where a.ProjectNo == projectNo
                                                         select b.QuotationDtlID).Count();

                                var CsComplete = (from a in db.TsdCSMsts
                                                join b in db.TsdCSDtls on a.CSMstID equals b.CSMstID
                                                where a.ProjectNo == projectNo
                                                && b.AdlStatus != null
                                                && b.TsdComments != null
                                                  select b.CSDtlID).Count();


                                var minDate = (from a in db.TsdCSMsts
                                               join b in db.TsdCSDtls on a.CSMstID equals b.CSMstID
                                               where a.ProjectNo == projectNo
                                               select b.AdlCommentsDate).FirstOrDefault();

                                var maxDate = (from a in db.TsdCSMsts
                                               join b in db.TsdCSDtls on a.CSMstID equals b.CSMstID
                                               where a.ProjectNo == projectNo
                                               && b.TsdCommentsDate != null
                                               select new { b.TsdCommentsDate,
                                               b.CSDtlID}).OrderByDescending(x=>x.CSDtlID).FirstOrDefault();

                                DateTime? MinDate = null;
                                DateTime? MaxDate = null;

                                if (minDate != null)
                                {
                                    MinDate = DateTime.ParseExact(minDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                                }

                                if (minDate != null)
                                {
                                    MaxDate = DateTime.ParseExact(maxDate.TsdCommentsDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                                }

                                _adt.InsertActivityStatus(projectNo, "", formName, deptName, MinDate, MaxDate, quotationReceive + " Item(s) quotation receive, " + CsComplete + "  Item(s) comparative statement complete", userId.ToString(), tsdCSMstDb.CSMstID);

                                //End Activity Status Info
                            }
                        }
                    }
                    catch (Exception e)
                    {
                        isTrue = false;
                    }
                }
            }

            return isTrue;
        }

        public object GetComparativeStatementList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string dptShortName = HttpContext.Current.Session["DPTShortName"].ToString();
                var AllProject = (from cm in db.TsdCSMsts
                                  join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                  join vr in db.VW_RequisitionDetails on cm.RequisitionNo equals vr.RequisitionNo
                                  join vp in db.VW_ProductInfo on cm.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on cm.ProjectNo equals r.ProjectNo
                                  //join pm in db.TSDReqPriceApprovalMsts on new {cm.RequisitionNo,cm.ItemTypeCode } equals new {pm.RequisitionNo, pm.ItemTypeCode } into priceApprGrp
                                  //from pm in priceApprGrp.DefaultIfEmpty()
                                  where cm.ItemTypeCode == vr.ItemTypeCode && cm.ItemName == vr.ItemName
                                        //&& !(from pm in db.TSDReqPriceApprovalMsts
                                        //     where cm.RequisitionNo == pm.RequisitionNo && cm.ItemTypeCode == pm.ItemTypeCode && cm.ItemName == pm.ItemName
                                        //     select pm.ItemName).Contains(cm.ItemName)
                                        && r.EmployeeID == empId
                                  select new
                                  {
                                      cm.CSMstID,
                                      cm.ProjectNo,
                                      cm.RequisitionNo,
                                      cm.RequisitionDate,
                                      cm.FinalizeNo,
                                      cm.FinalizeDate,
                                      cm.UnitMeasure,
                                      cm.MOQ,
                                      cm.Qty,
                                      cm.Remarks,
                                      cm.ItemTypeCode,
                                      cm.ItemName,
                                      vr.ItemTypeName,
                                      vr.Specification,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department,
                                      //ReqPriceApprovalMstID=(int?)pm.ReqPriceApprovalMstID,
                                      DptShortName = dptShortName
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProject;
            }
        }

        public object IsReqPriceApprovalExist(string finalizeNo, string itemTypeCode, string itemName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intItemTypeCode = Convert.ToInt32(itemTypeCode);
                var emList = (from tc in db.TSDReqPriceApprovalMsts
                              where tc.FinalizeNo == finalizeNo && tc.ItemTypeCode == intItemTypeCode && tc.ItemName == itemName
                              select new
                              {
                                  tc.ReqPriceApprovalMstID
                              }).ToList();

                return emList;
            }
        }

        //public object GetComparativeStatementDtlInfoByCSMstID(string quotationMstId)
        //{
        //    using (PDMSEntities db = new PDMSEntities())
        //    {
        //        int intQuotationMstId = Convert.ToInt32(quotationMstId);
        //        var AllQuotationDtl = (from qm in db.TSDQuotationMsts
        //                               join qd in db.TSDQuotationDtls on qm.QuotationMstID equals qd.QuotationMstID
        //                               where qd.QuotationMstID == intQuotationMstId
        //                               select new
        //                               {
        //                                   qd.SupplierName,
        //                                   qd.ManufacturerName,
        //                                   qd.LocalAgentName,
        //                                   qd.QuotationInvitationDate,
        //                                   qd.QuotationReceiveDate,
        //                                   qd.UnitPrice,
        //                                   qd.Remarks

        //                               }).Distinct().ToList();
        //        return AllQuotationDtl;
        //    }
        //}

        public object GetCSDtlInfoByCsMstId(string csMstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intQuotationMstId = Convert.ToInt32(csMstId);
                var AllQuotationDtl = (from cm in db.TsdCSMsts
                                       join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                       where cd.CSMstID == intQuotationMstId
                                       select new
                                       {
                                           cd.SupplierName,
                                           cd.ManufacturerName,
                                           cd.LocalAgentName,
                                           cd.AdlStatus,
                                           cd.AdlComments,
                                           cd.AdlCommentsDate,
                                           cd.TsdStatus,
                                           cd.TsdComments,
                                           cd.TsdCommentsDate
                                       }).Distinct().ToList();
                return AllQuotationDtl;
            }
        }
    }
}