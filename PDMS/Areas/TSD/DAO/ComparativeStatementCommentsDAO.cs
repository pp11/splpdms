using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Globalization;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class ComparativeStatementCommentsDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForComparativeStatement()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProject = (from cm in db.TsdCSMsts
                                  join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                  join vp in db.VW_ProductInfo on cm.ProjectNo equals vp.ProjectNo
                                  join r in db.EmpProjectMappings on cm.ProjectNo equals r.ProjectNo
                                  where cd.AdlStatus == null
                                        && r.EmployeeID == empId
                                  select new
                                  {
                                      cm.ProjectNo,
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
                var AllRequisition = (from cm in db.TsdCSMsts
                                      join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                                      join vr in db.VW_RequisitionDetails on cm.RequisitionNo equals vr.RequisitionNo
                                      where cd.AdlStatus == null && cm.ProjectNo == projectNo
                                      select new
                                      {
                                          vr.RequisitionNo,
                                          vr.RequisitionDate,
                                          vr.DepartmentName,
                                          cm.FinalizeNo,
                                          cm.FinalizeDate
                                      }).Distinct().ToList();
                return AllRequisition;
            }
        }

        public object GetItemDtlInfoByRequisitionNo(string requisitionNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string dptShortName = HttpContext.Current.Session["DPTShortName"].ToString();

                var allItem = (from cm in db.TsdCSMsts
                               join cd in db.TsdCSDtls on cm.CSMstID equals cd.CSMstID
                               join vr in db.VW_RequisitionDetails on cm.RequisitionNo equals vr.RequisitionNo
                               where cm.RequisitionNo == requisitionNo && cm.ItemTypeCode == vr.ItemTypeCode && cm.ItemName == vr.ItemName
                               where cd.AdlStatus == null
                               select new
                               {
                                   cm.CSMstID,
                                   vr.ItemTypeCode,
                                   vr.ItemName,
                                   vr.ItemTypeName,
                                   vr.Specification,
                                   cm.UnitMeasure,
                                   cm.MOQ,
                                   cm.Qty,
                                   cm.Remarks,
                                   DptShortName = dptShortName
                               }).Distinct().ToList();
                return allItem;
            }
        }

        //public object GetQuotationDtlInfoByQuotationMstID(string quotationMstId)
        //{
        //    using (PDMSEntities db = new PDMSEntities())
        //    {
        //        int intQuotationMstId = Convert.ToInt32(quotationMstId);
        //        var allQuotation = (from qm in db.TSDQuotationMsts
        //                            join qd in db.TSDQuotationDtls on qm.QuotationMstID equals qd.QuotationMstID
        //                            where qd.QuotationMstID == intQuotationMstId
        //                            select new
        //                            {
        //                                qd.SupplierName,
        //                                qd.ManufacturerName,
        //                                qd.LocalAgentName
        //                            }).Distinct().ToList();
        //        return allQuotation;
        //    }
        //}
        public bool InsertOrUpdateComparativeStatement(string CSMstID, List<TsdCSDtl> tsdCSDtlDb, string formName, string deptName)
        {
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string stringUserId = userId.ToString();
            int intCSMstID = Convert.ToInt32(CSMstID);
            IUMode = "I";

            //if (tsdCSMstDb.CSMstID == 0)
            //{
            //    using (PDMSEntities obj = new PDMSEntities())
            //    {
            //        try
            //        {
            //            obj.TsdCSMsts.Add(tsdCSMstDb);
            //            obj.SaveChanges();

            //            MaxID = tsdCSMstDb.CSMstID.ToString();
            //            //MaxCode = tsdQuotationMstDb.FinalizeNo;
            //            _adt.InsertAudit("frmComparativeStatement", "TsdCSMsts", IUMode,
            //                tsdCSMstDb.ProjectNo, tsdCSMstDb.CSMstID);
            //            isTrue = true;
            //        }
            //        catch (DbEntityValidationException ex)
            //        {
            //            if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
            //            {
            //                IUMode = "Unique";
            //                isTrue = true;
            //            }
            //            else
            //            {
            //                isTrue = false;
            //            }

            //        }
            //    }
            //}
            //else
            //{
            //    using (PDMSEntities db = new PDMSEntities())
            //    {
            //        try
            //        {
            //            IUMode = "U";
            //            db.TsdCSMsts.Attach(tsdCSMstDb);

            //            var entry = db.Entry(tsdCSMstDb);
            //            entry.State = EntityState.Modified;

            //            entry.Property(e => e.FinalizeDate).IsModified = false;
            //            entry.Property(e => e.Qty).IsModified = false;
            //            entry.Property(e => e.MOQ).IsModified = false;
            //            entry.Property(e => e.Remarks).IsModified = true;

            //            db.SaveChanges();

            //            //MaxCode = tsdQuotationMstDb.ProposalNo;
            //            MaxID = tsdCSMstDb.CSMstID.ToString();
            //            //MaxCode = tsdQuotationMstDb.FinalizeNo;
            //            _adt.InsertAudit("frmComparativeStatement", "TsdCSMsts", IUMode,
            //                tsdCSMstDb.ProjectNo, tsdCSMstDb.CSMstID);
            //            isTrue = true;
            //        }

            //        catch (Exception ex)
            //        {
            //            if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
            //            {
            //                IUMode = "Unique";
            //                isTrue = true;
            //            }
            //            else
            //            {
            //                isTrue = false;
            //            }
            //        }

            //    }
            //}

            //if (isTrue)
            //{
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    var del = (from y in db.TsdCSDtls
                               where y.CSMstID == intCSMstID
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
                            tsdcsDtl.CSMstID = intCSMstID;
                            if (string.IsNullOrEmpty(tsdcsDtl.AdlCommentsDate))
                            {
                                tsdcsDtl.AdlCommentsDate = DateTime.Today.ToString("dd/MM/yyyy");
                            }
                            db.TsdCSDtls.Add(tsdcsDtl);
                            db.SaveChanges();

                        }

                        // Start Activity Status Info

                        var vProjectNo = (from a in db.TsdCSMsts
                                          join b in db.TsdCSDtls on a.CSMstID equals b.CSMstID
                                          where b.CSMstID == intCSMstID
                                          select new { a.ProjectNo }).FirstOrDefault();
                        String projectNo = vProjectNo.ProjectNo;


                        var Comments = (from a in db.TsdCSMsts
                                        join b in db.TsdCSDtls on a.CSMstID equals b.CSMstID
                                        where a.ProjectNo == projectNo
                                        && b.AdlStatus != null
                                        select b.CSDtlID).Count();


                        var minDate = (from a in db.TsdCSMsts
                                       join b in db.TsdCSDtls on a.CSMstID equals b.CSMstID
                                       where b.CSMstID == intCSMstID
                                       select b.AdlCommentsDate).Min();

                        var maxDate = (from a in db.TsdCSMsts
                                       join b in db.TsdCSDtls on a.CSMstID equals b.CSMstID
                                       where b.CSMstID == intCSMstID
                                       select b.AdlCommentsDate).Max();

                        DateTime? MinDate = null;
                        DateTime? MaxDate = null;

                        if (minDate != null)
                        {
                            MinDate = DateTime.ParseExact(minDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                        }

                        if (minDate != null)
                        {
                            MaxDate = DateTime.ParseExact(maxDate, "d/M/yyyy", CultureInfo.InvariantCulture);
                        }

                        _adt.InsertActivityStatus(projectNo, "", formName, deptName, MinDate, MaxDate, " Comments on " + Comments + " Item(s) ", userId.ToString(), intCSMstID);

                        //End Activity Status Info


                    }
                    isTrue = true;
                }
                catch (Exception)
                {
                    isTrue = false;
                }
            }

            // }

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
                                  where cm.ItemTypeCode == vr.ItemTypeCode && cm.ItemName == vr.ItemName && cd.AdlStatus != null
                                        //&& cd.TsdStatus!=null
                                        && r.EmployeeID == empId
                                  //!(from pm in db.TSDReqPriceApprovalMsts
                                  //                                        where cm.RequisitionNo == pm.RequisitionNo && cm.ItemTypeCode == pm.ItemTypeCode && cm.ItemName == pm.ItemName
                                  //                                        select pm.ItemName).Contains(cm.ItemName)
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
                                      //cd.TsdStatus,
                                      DptShortName = dptShortName
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return AllProject;
            }
        }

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