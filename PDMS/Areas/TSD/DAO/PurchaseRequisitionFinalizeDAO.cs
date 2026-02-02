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
    public class PurchaseRequisitionFinalizeDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForPR()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var AllProject = (from vr in db.VW_RequisitionDetails
                                  join vp in db.VW_ProductInfo on vr.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on vr.ProjectNo equals r.ProjectNo
                                  where !(from rm in db.TSDRequisitionFinalizeMsts
                                          join rd in db.TSDRequisitionFinalizeDtls on rm.RequisitionFinalizeMstID equals rd.RequisitionFinalizeMstID
                                          where vr.ItemTypeCode == rd.ItemTypeCode && vr.ItemName == rd.ItemName
                                          select rm.RequisitionNo).Contains(vr.RequisitionNo)
                                        && r.EmployeeID == empId
                                  select new
                                  {
                                      vr.ProjectNo,
                                      vp.GenericStrength,
                                      //vp.TherapeuticName,
                                      vp.DosageName,
                                      vp.Department
                                  }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return AllProject;
            }
        }

        public object GetRequisitionInfoByProjectNo(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllRequisition = (from vr in db.VW_RequisitionDetails
                                      where vr.ProjectNo == projectNo &&
                                            !(from rm in db.TSDRequisitionFinalizeMsts
                                              join rd in db.TSDRequisitionFinalizeDtls on rm.RequisitionFinalizeMstID equals rd.RequisitionFinalizeMstID
                                              where vr.ItemTypeCode == rd.ItemTypeCode && vr.ItemName == rd.ItemName
                                              select rm.RequisitionNo).Contains(vr.RequisitionNo)
                                      select new
                                      {
                                          vr.RequisitionNo,
                                          vr.RequisitionDate,
                                          vr.ReqType,
                                          vr.DepartmentName
                                      }).Distinct().ToList();
                return AllRequisition;
            }
        }

        public object GetPRDetailsByRequisitionNo(string requisitionNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var AllPRDetail = (from vr in db.VW_RequisitionDetails
                                   where vr.RequisitionNo == requisitionNo
                                         &&
                                         !(from rm in db.TSDRequisitionFinalizeMsts
                                           join rd in db.TSDRequisitionFinalizeDtls on rm.RequisitionFinalizeMstID equals rd.RequisitionFinalizeMstID
                                           where vr.ItemTypeCode == rd.ItemTypeCode && vr.ItemName == rd.ItemName
                                           select rm.RequisitionNo).Contains(vr.RequisitionNo)
                                   select new
                                   {
                                       vr.ItemTypeCode,
                                       vr.ItemName,
                                       vr.ItemTypeName,
                                       vr.Specification,
                                       vr.RequisitionQty,
                                       vr.UnitMeasure,
                                       FinalizeQty = vr.RequisitionQty
                                   }).Distinct().ToList();
                return AllPRDetail;
            }
        }

        public bool InsertOrUpdatePurchaseRequisitionFinalize(TSDRequisitionFinalizeMst tsdRequisitionFinalizeMstDb, List<TSDRequisitionFinalizeDtl> tsdRequisitionFinalizeDtlsDb, string formName, string deptName)
        {
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string stringUserId = userId.ToString();
            IUMode = "I";

            if (tsdRequisitionFinalizeMstDb.RequisitionFinalizeMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        int mxId = obj.TSDRequisitionFinalizeMsts.Select(s => s.FinalizeNo).Count();
                        string finalReqNo = "FPR" + DateTime.Now.ToString("yyMM") + (mxId + 1).ToString("000");

                        // string finalReqNo = "FNREQ-" + DateTime.Now.ToString("ddmmyyhhss");

                        //MaxID = (obj.tsdRequisitionFinalizeMstDb.Select(x => x.VendorSelectID).DefaultIfEmpty(0).Max() +
                        //         1).ToString();
                        //tsdRequisitionFinalizeMstDb.ProposalNo = (mxId + 1).ToString("0000");
                        tsdRequisitionFinalizeMstDb.FinalizeDate = DateTime.Today;
                        tsdRequisitionFinalizeMstDb.FinalizeNo = finalReqNo;
                        tsdRequisitionFinalizeMstDb.FinalizeBy = stringUserId;
                        obj.TSDRequisitionFinalizeMsts.Add(tsdRequisitionFinalizeMstDb);
                        obj.SaveChanges();

                        MaxID = tsdRequisitionFinalizeMstDb.RequisitionFinalizeMstID.ToString();
                        MaxCode = tsdRequisitionFinalizeMstDb.FinalizeNo;
                        _adt.InsertAudit("frmPurchaseRequisitionFinalize", "TSDRequisitionFinalizeMst", IUMode,
                            tsdRequisitionFinalizeMstDb.FinalizeNo, tsdRequisitionFinalizeMstDb.RequisitionFinalizeMstID);

                        // Start Activity Status Info
                        var minDate = obj.TSDRequisitionFinalizeMsts.Where(x => x.ProjectNo == tsdRequisitionFinalizeMstDb.ProjectNo).Min(s => s.FinalizeDate);
                        var maxDate = obj.TSDRequisitionFinalizeMsts.Where(x => x.ProjectNo == tsdRequisitionFinalizeMstDb.ProjectNo).Max(s => s.FinalizeDate);

                        var status1 = (from a in obj.VW_RequisitionDetails
                                           where a.ProjectNo == tsdRequisitionFinalizeMstDb.ProjectNo
                                           select a.RequisitionNo).Distinct().Count();

                        var status2 = (from a in obj.TSDRequisitionFinalizeMsts
                                                   where a.ProjectNo == tsdRequisitionFinalizeMstDb.ProjectNo
                                                   select a.RequisitionNo).Distinct().Count();

                        //int status1 = obj.VW_RequisitionDetails.Where(x => x.ProjectNo == tsdRequisitionFinalizeMstDb.ProjectNo).Count();
                        //int status2 = obj.TSDRequisitionFinalizeMsts.Where(x => x.ProjectNo == tsdRequisitionFinalizeMstDb.ProjectNo).Count();

                        _adt.InsertActivityStatus(tsdRequisitionFinalizeMstDb.ProjectNo, "", formName, deptName, minDate, maxDate, "No. of requisition raise : " + status1 + ", No. of requisition finalize : " + status2, userId.ToString(), tsdRequisitionFinalizeMstDb.RequisitionFinalizeMstID);
                        //End Activity Status Info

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
                        db.TSDRequisitionFinalizeMsts.Attach(tsdRequisitionFinalizeMstDb);

                        var entry = db.Entry(tsdRequisitionFinalizeMstDb);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.FinalizeDate).IsModified = false;
                        entry.Property(e => e.PurchaseType).IsModified = true;
                        entry.Property(e => e.FinalizeBy).IsModified = false;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();

                        //MaxCode = tsdRequisitionFinalizeMstDb.ProposalNo;
                        MaxID = tsdRequisitionFinalizeMstDb.RequisitionFinalizeMstID.ToString();
                        MaxCode = tsdRequisitionFinalizeMstDb.FinalizeNo;
                        _adt.InsertAudit("frmPurchaseRequisitionFinalize", "TSDRequisitionFinalizeMst", IUMode,
                            tsdRequisitionFinalizeMstDb.FinalizeNo, tsdRequisitionFinalizeMstDb.RequisitionFinalizeMstID);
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
                        var del = (from y in db.TSDRequisitionFinalizeDtls
                                   where y.RequisitionFinalizeMstID == tsdRequisitionFinalizeMstDb.RequisitionFinalizeMstID
                                   select y).ToList();

                        if (del.Count > 0)
                        {
                            db.TSDRequisitionFinalizeDtls.RemoveRange(del);
                            db.SaveChanges();
                        }
                        if (tsdRequisitionFinalizeDtlsDb != null)
                        {
                            foreach (var tsdreqDtl in tsdRequisitionFinalizeDtlsDb)
                            {
                                tsdreqDtl.RequisitionFinalizeMstID =
                                tsdRequisitionFinalizeMstDb.RequisitionFinalizeMstID;
                                db.TSDRequisitionFinalizeDtls.Add(tsdreqDtl);
                                db.SaveChanges();
                            }
                        }
                    }
                    catch
                    {
                        isTrue = false;
                    }
                }
            }

            return isTrue;
        }

        public object GetPurchaseRequisitionList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string stEmpId = empId.ToString();
                var AllProject = (from rm in db.TSDRequisitionFinalizeMsts
                                  join rd in db.TSDRequisitionFinalizeDtls on rm.RequisitionFinalizeMstID equals rd.RequisitionFinalizeMstID
                                  join vr in db.VW_RequisitionDetails on rm.RequisitionNo equals vr.RequisitionNo
                                  join vp in db.VW_ProductInfo on rm.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on rm.ProjectNo equals r.ProjectNo
                                  //join qm in db.TSDQuotationMsts on new { rm.RequisitionNo,rd.ItemTypeCode} equals new { qm.RequisitionNo,qm.ItemTypeCode }into quotationGrp
                                  //from qm in quotationGrp.DefaultIfEmpty()
                                  //from qm in quotationGrp.Where(f => f.ItemTypeCode == rd.ItemTypeCode).DefaultIfEmpty()
                                  where
                                      //!(from qm in db.TSDQuotationMsts
                                      //    where rm.RequisitionNo == qm.RequisitionNo && rd.ItemTypeCode == qm.ItemTypeCode && rd.ItemName == qm.ItemName
                                      //    select qm.RequisitionNo).Contains(rm.RequisitionNo)
                                      //  &&
                                      r.EmployeeID == empId && rm.FinalizeBy == stEmpId
                                  select new
                                  {
                                      rm.RequisitionFinalizeMstID,
                                      rm.ProjectNo,
                                      rm.RequisitionNo,
                                      rm.FinalizeNo,
                                      rm.FinalizeDate,
                                      rm.PurchaseType,
                                      rm.Remarks,
                                      vr.RequisitionDate,
                                      vr.DepartmentName,
                                      vp.GenericStrength,
                                      //QuotationMstID=(int?)qm.QuotationMstID,
                                      //rd.ItemTypeCode,
                                      //vp.TherapeuticName,
                                      vp.DosageName,
                                      vp.Department
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProject;
            }
        }

        public object IsQuotationExist(string finalizeNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                //int intitemTypeCode = Convert.ToInt32(itemTypeCode);
                var emList = (from tc in db.TSDQuotationMsts
                              where tc.FinalizeNo == finalizeNo
                              //&& tc.ItemTypeCode == intitemTypeCode && tc.ItemName == itemName
                              select new
                              {
                                  tc.QuotationMstID
                              }).ToList();

                return emList;
            }
        }

        public object GetPRDetailsByRequisitionFinalizeMstID(string requisitionFinalizeMstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intRequisitionFinalizeMstId = Convert.ToInt32(requisitionFinalizeMstId);
                var AllPRDetail = (from rd in db.TSDRequisitionFinalizeDtls
                                   join rm in db.TSDRequisitionFinalizeMsts on rd.RequisitionFinalizeMstID equals rm.RequisitionFinalizeMstID
                                   //join vr in db.VW_RequisitionDetails on rm.RequisitionNo equals vr.RequisitionNo
                                   join i in db.ItemTypeInfoes on rd.ItemTypeCode equals i.ItemTypeCode
                                   where rd.RequisitionFinalizeMstID == intRequisitionFinalizeMstId
                                   select new
                                   {
                                       rd.ItemTypeCode,
                                       rd.ItemName,
                                       i.ItemTypeName,
                                       rd.Specification,
                                       rd.RequisitionQty,
                                       rd.UnitMeasure,
                                       rd.FinalizeQty,
                                       rd.Remarks
                                   }).Distinct().ToList();
                return AllPRDetail;
            }
        }

        public object GetProjectForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from vp in db.VW_ProductInfo
                            join u in db.TSDRequisitionFinalizeMsts on vp.ProjectNo equals u.ProjectNo
                            join pa in db.ProjectApprovalMsts on vp.ProjectNo equals pa.ProjectNo
                            join co in db.CompanyInfoes on pa.CompanyCode equals co.CompanyCode
                            join cu in db.CompUnitInfoes on pa.CompUnitCode equals cu.CompUnitCode
                            select new
                            {
                                vp.ProjectNo,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.TherapeuticName,
                                vp.Department,
                                co.CompanyName,
                                cu.CompUnitName
                            }).Distinct().ToList();

                return list;
            }
        }

        public object PurchaseRequisitionHtryForReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_PurchaseReqHtry
                             where vr.ProjectNo == projNo
                             select new
                             {
                                 vr.ProjectNo,
                                 vr.GenericStrength,
                                 vr.DosageName,
                                 vr.TherapeuticName,
                                 vr.CompanyName,
                                 vr.CompUnitName,
                                 vr.RequisitionNo,
                                 vr.RequisitionDate,
                                 vr.ItemName,
                                 vr.ItemTypeName,
                                 vr.FinalizeStatus,
                                 vr.QuotationStatus,
                                 vr.CSStatus,
                                 vr.PriceApprovalStatus,
                                 vr.POStatus
                             }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return pList;
            }
        }
    }
}