using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class BlockListDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from rm in db.TSDReqPriceApprovalMsts
                                // join xd in db.ItemTypeInfoes on t.ItemTypeCode equals xd.ItemTypeCode
                            join vp in db.VW_ProductInfo on rm.ProjectNo equals vp.ProjectNo
                            join r in db.EmpProjectMappings on rm.ProjectNo equals r.ProjectNo
                            where !(from bi in db.BlockListNocInfoes
                                    where rm.RequisitionNo == bi.RequisitionNo && rm.ItemTypeCode == bi.ItemTypeCode
                                    && rm.ItemName == bi.ItemName
                                    select bi.ItemName).Contains(rm.ItemName)
                                  && r.EmployeeID == empId
                            select new
                            {
                                rm.ProjectNo,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.Department
                            }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return list;
            }
        }

        public object GetRequisitionList(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from rm in db.TSDReqPriceApprovalMsts
                                //join xd in db.ItemTypeInfoes on rm.ItemTypeCode equals xd.ItemTypeCode
                            join xd in db.VW_RequisitionDetails on rm.RequisitionNo equals xd.RequisitionNo
                            where rm.ProjectNo == projNo
                                  //&& (from dt in db.TsdCSDtls where dt.CSMstID == t.CSMstID && dt.TsdStatus.Length > 0 && dt.AdlStatus.Length > 0 select dt.CSMstID).Contains(t.CSMstID)
                                  && !(from u in db.BlockListNocInfoes
                                       where u.ProjectNo == projNo && u.RequisitionNo == rm.RequisitionNo
                                       select u.ItemName).Contains(rm.ItemName)
                                  && rm.ItemTypeCode == xd.ItemTypeCode && rm.ItemName == xd.ItemName
                            select new
                            {
                                rm.FinalizeNo,
                                rm.FinalizeDate,
                                rm.RequisitionNo,
                                rm.RequisitionDate,
                                rm.UnitMeasure,
                                rm.MOQ,
                                rm.Qty,
                                rm.ItemName,
                                rm.ItemTypeCode,
                                xd.ItemTypeName,
                                xd.Specification
                            }).ToList();

                return list;
            }
        }

        public bool InsertOrUpdateBlockList(BlockListNocInfo mst, string formName, string deptName)
        {
            string usrid = HttpContext.Current.Session["empID"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.BlockListNocID == 0)
                    {
                        IUMode = "I";

                        //mst.PreparedBy = usrid;
                        // mst.PreparedDate = DateTime.Now;

                        db.BlockListNocInfoes.Add(mst);
                        db.SaveChanges();

                        MaxID = mst.BlockListNocID.ToString();
                        //MaxCode = mst.ReqPriceApprovalMstID.ToString();
                        _adt.InsertAudit("frmBlockListNoc", "BlockListNocInfo", IUMode, mst.ProjectNo, mst.BlockListNocID);

                        // Start Activity Status Info
                        var minDate = db.BlockListNocInfoes.Where(x => x.ProjectNo == mst.ProjectNo).Min(s => s.BlNocDate);
                        var maxDate = db.BlockListNocInfoes.Where(x => x.ProjectNo == mst.ProjectNo).Max(s => s.BlNocDate);
                        int status = db.BlockListNocInfoes.Where(x => x.ProjectNo == mst.ProjectNo).Count();
                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, minDate, maxDate, status + " Item(s) block list complete", usrid, mst.BlockListNocID);
                        //End Activity Status Info
                    }
                    else
                    {
                        IUMode = "U";

                        db.BlockListNocInfoes.Attach(mst);

                        var entry = db.Entry(mst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.BlNocDate).IsModified = true;
                        entry.Property(e => e.BlNocNo).IsModified = true;
                        entry.Property(e => e.UnitMeasure).IsModified = false;

                        db.SaveChanges();

                        MaxID = mst.BlockListNocID.ToString();
                        //MaxCode = mst.ReqPriceApprovalMstID.ToString();
                        _adt.InsertAudit("frmBlockListNoc", "BlockListNocInfo", IUMode, mst.ProjectNo, mst.BlockListNocID);

                        // Start Activity Status Info
                        var minDate = db.BlockListNocInfoes.Where(x => x.ProjectNo == mst.ProjectNo).Min(s => s.BlNocDate);
                        var maxDate = db.BlockListNocInfoes.Where(x => x.ProjectNo == mst.ProjectNo).Max(s => s.BlNocDate);
                        int status = db.BlockListNocInfoes.Where(x => x.ProjectNo == mst.ProjectNo).Count();
                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, minDate, maxDate, status + " Item(s) block list complete", usrid, mst.BlockListNocID);
                        //End Activity Status Info
                    }
                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }

        public object GetBlockListNocList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from bi in db.BlockListNocInfoes
                                //join xd in db.ItemTypeInfoes on bi.ItemTypeCode equals xd.ItemTypeCode
                            join xd in db.VW_RequisitionDetails on bi.RequisitionNo equals xd.RequisitionNo
                            join vp in db.VW_ProductInfo on bi.ProjectNo equals vp.ProjectNo
                            join r in db.EmpProjectMappings on bi.ProjectNo equals r.ProjectNo
                            where r.EmployeeID == empId && bi.ItemTypeCode == xd.ItemTypeCode && bi.ItemName == xd.ItemName
                            //where !(from bi in db.BlockListNocInfoes
                            //    where rm.RequisitionNo == bi.RequisitionNo && rm.ItemTypeCode == bi.ItemTypeCode
                            //                                               && rm.ItemName == bi.ItemName
                            //    select bi.ItemName).Contains(rm.ItemName)
                            select new
                            {
                                bi.BlockListNocID,
                                bi.ProjectNo,
                                vp.GenericStrength,
                                vp.DosageName,
                                vp.Department,
                                bi.FinalizeNo,
                                bi.FinalizeDate,
                                bi.RequisitionNo,
                                bi.RequisitionDate,
                                bi.BlNocNo,
                                bi.BlNocDate,
                                bi.ItemName,
                                bi.ItemTypeCode,
                                xd.ItemTypeName,
                                xd.Specification,
                                bi.Remarks,
                                bi.UnitMeasure,
                                bi.MOQ
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}