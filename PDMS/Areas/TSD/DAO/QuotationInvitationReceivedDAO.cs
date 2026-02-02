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
    public class QuotationInvitationReceivedDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForQuotation()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var AllProject = (from rm in db.TSDRequisitionFinalizeMsts
                                  join rd in db.TSDRequisitionFinalizeDtls on rm.RequisitionFinalizeMstID equals rd.RequisitionFinalizeMstID
                                  join vp in db.VW_ProductProposal on rm.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on rm.ProjectNo equals r.ProjectNo
                                  where !(from qm in db.TSDQuotationMsts
                                          where rm.RequisitionNo == qm.RequisitionNo && rd.ItemTypeCode == qm.ItemTypeCode && rd.ItemName == qm.ItemName
                                          select qm.RequisitionNo).Contains(rm.RequisitionNo)
                                        && r.EmployeeID == empId
                                  select new
                                  {
                                      rm.ProjectNo,
                                      vp.GenericStrength,
                                      vp.Department,
                                      vp.DosageName
                                  }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return AllProject;
            }
        }

        public object GetRequisitionInfoByProjectNo(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllRequisition = (from rm in db.TSDRequisitionFinalizeMsts
                                      join rd in db.TSDRequisitionFinalizeDtls on rm.RequisitionFinalizeMstID equals rd.RequisitionFinalizeMstID
                                      join vr in db.VW_RequisitionDetails on rm.RequisitionNo equals vr.RequisitionNo
                                      where vr.ProjectNo == projectNo
                                        && !(from qm in db.TSDQuotationMsts
                                             where rm.RequisitionNo == qm.RequisitionNo && rd.ItemTypeCode == qm.ItemTypeCode && rd.ItemName == qm.ItemName
                                             select qm.RequisitionNo).Contains(rm.RequisitionNo)
                                      select new
                                      {
                                          vr.RequisitionNo,
                                          vr.RequisitionDate,
                                          vr.DepartmentName,
                                          rm.FinalizeNo,
                                          rm.FinalizeDate
                                      }).Distinct().ToList();
                return AllRequisition;
            }
        }

        public object GetItemDtlInfoByRequisitionNo(string requisitionNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllQuotation = (from rm in db.TSDRequisitionFinalizeMsts
                                    join rd in db.TSDRequisitionFinalizeDtls on rm.RequisitionFinalizeMstID equals rd.RequisitionFinalizeMstID
                                    join i in db.ItemTypeInfoes on rd.ItemTypeCode equals i.ItemTypeCode
                                    where rm.RequisitionNo == requisitionNo
                                    && !(from qm in db.TSDQuotationMsts
                                         where rm.RequisitionNo == qm.RequisitionNo && rd.ItemTypeCode == qm.ItemTypeCode && rd.ItemName == qm.ItemName
                                         select qm.ItemName).Contains(rd.ItemName)
                                    select new
                                    {
                                        rd.ItemTypeCode,
                                        rd.ItemName,
                                        i.ItemTypeName,
                                        rd.Specification,
                                        rd.FinalizeQty,
                                        rd.UnitMeasure
                                    }).Distinct().ToList();
                return AllQuotation;
            }
        }

        public bool InsertOrUpdateQuotationInvitationReceived(TSDQuotationMst tsdQuotationMstDb, List<TSDQuotationDtl> tsdQuotationDtlsDb, string formName, string deptName)
        {
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string stringUserId = userId.ToString();
            IUMode = "I";

            if (tsdQuotationMstDb.QuotationMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.TSDQuotationMsts.Add(tsdQuotationMstDb);
                        obj.SaveChanges();

                        MaxID = tsdQuotationMstDb.QuotationMstID.ToString();
                        MaxCode = tsdQuotationMstDb.FinalizeNo;
                        _adt.InsertAudit("frmQuotationInvitationReceived", "TSDQuotationMst", IUMode,
                            tsdQuotationMstDb.FinalizeNo, tsdQuotationMstDb.QuotationMstID);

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
                        db.TSDQuotationMsts.Attach(tsdQuotationMstDb);

                        var entry = db.Entry(tsdQuotationMstDb);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.FinalizeDate).IsModified = false;
                        entry.Property(e => e.Qty).IsModified = true;
                        entry.Property(e => e.MOQ).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.POSharingDate).IsModified = true;
                        entry.Property(e => e.NOCApplyDate).IsModified = true;
                        entry.Property(e => e.NOCApprovalDate).IsModified = true;
                        entry.Property(e => e.LCDate).IsModified = true;
                        entry.Property(e => e.UnitMeasure).IsModified = false;

                        db.SaveChanges();

                        //MaxCode = tsdQuotationMstDb.ProposalNo;
                        MaxID = tsdQuotationMstDb.QuotationMstID.ToString();
                        MaxCode = tsdQuotationMstDb.FinalizeNo;
                        _adt.InsertAudit("frmQuotationInvitationReceived", "TSDQuotationMst", IUMode,
                            tsdQuotationMstDb.FinalizeNo, tsdQuotationMstDb.QuotationMstID);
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
                        var del = (from y in db.TSDQuotationDtls
                                   where y.QuotationMstID == tsdQuotationMstDb.QuotationMstID
                                   select y).ToList();

                        if (del.Count > 0)
                        {
                            db.TSDQuotationDtls.RemoveRange(del);
                            db.SaveChanges();
                        }
                        if (tsdQuotationDtlsDb != null)
                        {
                            foreach (var tsdquoDtl in tsdQuotationDtlsDb)
                            {
                                tsdquoDtl.QuotationMstID =
                                tsdQuotationMstDb.QuotationMstID;
                                db.TSDQuotationDtls.Add(tsdquoDtl);
                                db.SaveChanges();

                                // Start Activity Status Info

                                //var minDate = (from a in db.TSDQuotationMsts                                             
                                //               where a.ProjectNo == tsdQuotationMstDb.ProjectNo
                                //               select a.NOCApplyDate).ToString();
                                //DateTime MinDate = DateTime.ParseExact(minDate, "d/M/yyyy", CultureInfo.InvariantCulture);

                                //var maxDate = (from a in db.TSDQuotationMsts
                                //               where a.ProjectNo == tsdQuotationMstDb.ProjectNo
                                //               select a.NOCApprovalDate).ToString();
                                //DateTime MaxDate = DateTime.ParseExact(maxDate, "d/M/yyyy", CultureInfo.InvariantCulture);

                                var ReqFinalize = (from a in db.TSDRequisitionFinalizeMsts
                                                   join b in db.TSDRequisitionFinalizeDtls on a.RequisitionFinalizeMstID equals b.RequisitionFinalizeMstID
                                                   where a.ProjectNo == tsdQuotationMstDb.ProjectNo
                                                   select b.RequisitionFinalizeDtlID).Count();

                                var QuotationInvitation = (from a in db.TSDQuotationMsts
                                                           join b in db.TSDQuotationDtls on a.QuotationMstID equals b.QuotationMstID
                                                           where a.ProjectNo == tsdQuotationMstDb.ProjectNo
                                                           select b.QuotationDtlID).Count();

                                //_adt.InsertActivityStatus(tsdQuotationMstDb.ProjectNo, "", formName, deptName, MinDate, MaxDate, "No. of item finalize : " + ReqFinalize + ", No. of quotation invitation & receive : " + QuotationInvitation, userId.ToString(), tsdQuotationMstDb.QuotationMstID);
                                //End Activity Status Info
                            }
                        }
                    }
                    catch (Exception)
                    {
                        isTrue = false;
                    }
                }
            }

            return isTrue;
        }

        public object GetQuotationInvitationReceivedList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var AllProject = (from qm in db.TSDQuotationMsts
                                  join vr in db.VW_RequisitionDetails on qm.RequisitionNo equals vr.RequisitionNo
                                  join vp in db.VW_ProductProposal on qm.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on qm.ProjectNo equals r.ProjectNo
                                  where qm.ItemTypeCode == vr.ItemTypeCode && qm.ItemName == vr.ItemName
                                  && r.EmployeeID == empId
                                  select new
                                  {
                                      qm.QuotationMstID,
                                      qm.ProjectNo,
                                      qm.RequisitionNo,
                                      qm.RequisitionDate,
                                      qm.FinalizeNo,
                                      qm.FinalizeDate,
                                      qm.UnitMeasure,
                                      qm.MOQ,
                                      qm.Qty,
                                      qm.Remarks,
                                      qm.ItemTypeCode,
                                      qm.ItemName,
                                      vr.ItemTypeName,
                                      vr.Specification,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department,
                                      qm.POSharingDate,
                                      qm.NOCApplyDate,
                                      qm.NOCApprovalDate,
                                      qm.LCDate
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProject;
            }
        }

        public object IsCSExist(string finalizeNo, string itemTypeCode, string itemName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intItemTypeCode = Convert.ToInt32(itemTypeCode);
                var emList = (from tc in db.TsdCSMsts
                              where tc.FinalizeNo == finalizeNo && tc.ItemTypeCode == intItemTypeCode && tc.ItemName == itemName
                              select new
                              {
                                  tc.CSMstID
                              }).ToList();

                return emList;
            }
        }

        public object GetQuotationDtlInfoByQuotationMstId(string quotationMstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intQuotationMstId = Convert.ToInt32(quotationMstId);
                var AllQuotationDtl = (from qm in db.TSDQuotationMsts
                                       join qd in db.TSDQuotationDtls on qm.QuotationMstID equals qd.QuotationMstID
                                       where qd.QuotationMstID == intQuotationMstId
                                       select new
                                       {
                                           qd.SupplierName,
                                           qd.ManufacturerName,
                                           qd.LocalAgentName,
                                           //qd.QuotationInvitationDate,
                                           //qd.QuotationReceiveDate,
                                           qd.UnitPrice,
                                           qd.Remarks
                                       }).Distinct().ToList();
                return AllQuotationDtl;
            }
        }

        public object GetVendorInfoList(string itemTypeCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intItemTypeCode = Convert.ToInt32(itemTypeCode);
                var allVendorInfo = (from tv in db.TSDProjectWiseVendorInfoes
                                     join c in db.CountryInfoes on tv.Country equals c.CountryCode
                                     where tv.ItemType == intItemTypeCode
                                     select new
                                     {
                                         tv.SupplierName,
                                         tv.ManufacturerName,
                                         tv.LocalAgentName,
                                         tv.ManufacturereEmail,
                                         tv.SupplierEmail,
                                         tv.LocalAgentEmail,
                                         c.CountryName
                                     }).Distinct().ToList();
                return allVendorInfo;
            }
        }
    }
}