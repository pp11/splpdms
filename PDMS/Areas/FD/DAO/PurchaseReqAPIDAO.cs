using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PurchaseReqAPIDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private readonly DbHelper _dh = new DbHelper();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var dpt = db.DepartmentInfoes.FirstOrDefault(x => x.DepartmentCode == dptCode);

                if (dpt.ShortName == "ADL-FP" || dpt.ShortName == "ADL-RM" || dpt.ShortName == "FD")
                {
                    var list = (from t in db.VW_LRGAInfo
                                join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                                join p in db.ProjectApprovalMsts on t.ProjectNo equals p.ProjectNo
                                join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                                where r.EmployeeID == empId && t.DepartmentCode == dptCode
                                select new
                                {
                                    x.ProjectNo,
                                    x.GenericStrength,
                                    x.DosageName,
                                    x.Department,
                                    p.CompanyCode
                                }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                    return list;
                }

                var listB = (from x in db.VW_ProductInfo
                             join fm in db.FDInformProjectItemMsts on x.ProjectNo equals fm.ProjectNo
                             join fd in db.FDInformProjectItemDtls on fm.InformProjectItemMstID equals fd.InformProjectItemMstID
                             join p in db.ProjectApprovalMsts on fm.ProjectNo equals p.ProjectNo
                             join vp in db.VW_ProductInfo on fm.ProjectNo equals vp.ProjectNo
                             join r in db.EmpProjectMappings on fm.ProjectNo equals r.ProjectNo
                             where !(from rm in db.RequisitionApiExMsts
                                     join rd in db.RequisitionApiExDtls on rm.RequisitonApiExMstID equals rd.RequisitonApiExMstID
                                     where fd.ItemTypeCode == rd.ItemTypeCode && fd.ItemName == rd.ItemName
                                     select rm.ProjectNo).Contains(fm.ProjectNo)
                                   && r.EmployeeID == empId
                             select new
                             {
                                 x.ProjectNo,
                                 x.GenericStrength,
                                 x.DosageName,
                                 x.Department,
                                 p.CompanyCode
                             }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return listB;
            }
        }

        public bool SaveRequsition(RequisitionApiExMst mst, List<RequisitionApiExDtl> dtls, string formName, string deptName)
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.RequisitonApiExMstID == 0)
                    {
                        var todayDate = DateTime.Now.ToString("yyMM");
                        string qry = "SELECT COUNT(*) COUNT FROM RequisitionApiExMst WHERE FORMAT(RequisitonApiExDate,'yyMM')  = '" + todayDate + "'";

                        DataTable countList = _dh.GetDataTable(qry);
                        int mxId = Convert.ToInt32(countList.Rows[0]["COUNT"]);
                        //int mxId = db.RequisitionApiExMsts.Select(s => s.RequisitonApiExNo).Count();
                        string reqNo = "PRAE" + DateTime.Now.ToString("yyMM") + (mxId + 1).ToString("000");
                        mst.RequisitonApiExNo = reqNo;
                        mst.RequisitonApiExDate = DateTime.Now;

                        mst.RaisedBy = userId.ToString();
                        mst.DepartmentCode = dptCode;
                        //mst.CompanyCode = companyCode;
                        db.RequisitionApiExMsts.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.RequisitionApiExMsts.Where(w => w.RequisitonApiExMstID == mst.RequisitonApiExMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                        }

                        db.SaveChanges();
                    }

                    MaxID = mst.RequisitonApiExMstID.ToString();
                    MaxCode = mst.RequisitonApiExNo;
                    _adt.InsertAudit("frmPurchaseReqAPI", "RequisitionApiExMst", IUMode, mst.ProjectNo, mst.RequisitonApiExMstID);
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        return false;
                    }
                }
                try
                {
                    var del = (from y in db.RequisitionApiExDtls
                               where y.RequisitonApiExMstID == mst.RequisitonApiExMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.RequisitionApiExDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            fdDtl.RequisitonApiExMstID = mst.RequisitonApiExMstID;
                            db.RequisitionApiExDtls.Add(fdDtl);
                            db.SaveChanges();
                        }

                        var minDate = (from a in db.RequisitionApiExMsts
                                       where a.ProjectNo == mst.ProjectNo
                                       && a.DepartmentCode == dptCode
                                       select a.RequisitonApiExDate).Min();

                        var maxDate = (from a in db.RequisitionApiExMsts
                                       where a.ProjectNo == mst.ProjectNo
                                       && a.DepartmentCode == dptCode
                                       select a.RequisitonApiExDate).Max();

                        int Requisition = (from a in db.RequisitionApiExMsts
                                           where a.ProjectNo == mst.ProjectNo
                                           && a.DepartmentCode == dptCode
                                           select a.RequisitonApiExNo).Distinct().Count();

                        int Api = (from a in db.RequisitionApiExMsts
                                   join b in db.RequisitionApiExDtls on a.RequisitonApiExMstID equals b.RequisitonApiExMstID
                                   where a.ProjectNo == mst.ProjectNo
                                   && a.DepartmentCode == dptCode
                                   && b.ItemTypeCode == 5
                                   select b.RequisitonApiExDtlID).Count();

                        int Excipient = (from a in db.RequisitionApiExMsts
                                         join b in db.RequisitionApiExDtls on a.RequisitonApiExMstID equals b.RequisitonApiExMstID
                                         where a.ProjectNo == mst.ProjectNo
                                         && a.DepartmentCode == dptCode
                                         && b.ItemTypeCode == 6
                                         select b.RequisitonApiExDtlID).Count();

                        var DepShortName = (from a in db.DepartmentInfoes
                                            where a.DepartmentCode == dptCode
                                            select new { a.ShortName }).FirstOrDefault();

                        String depName = DepShortName.ShortName;

                        var status = " No. of Requisition Raise : " + Requisition + " , No. of API : " + Api + " , No. of Excipient : " + Excipient;

                        _adt.InsertProjectDeptActivityStatus(mst.ProjectNo, "", formName, depName, minDate, maxDate, status, userId.ToString(), mst.RequisitonApiExMstID);
                    }
                    else
                    {
                        return false;
                    }
                }
                catch
                {
                    // ignored
                }
            }

            return true;
        }

        public object GetRequisitionList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from t in db.RequisitionApiExMsts
                            join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            join d in db.DepartmentInfoes on t.DepartmentCode equals d.DepartmentCode
                            join u in db.TSDRequisitionFinalizeMsts on t.RequisitonApiExNo equals u.RequisitionNo into requisitionFinal
                            from u in requisitionFinal.DefaultIfEmpty()
                            where
                                //!(from u in db.TSDRequisitionFinalizeMsts select u.RequisitionNo).Contains(t.RequisitionRldNo)
                                //  &&
                                r.EmployeeID == empId && t.DepartmentCode == dptCode
                            select new
                            {
                                x.ProjectNo,
                                d.DepartmentName,
                                x.GenericStrength,
                                x.DosageName,
                                x.Department,
                                t.CompanyCode,
                                t.RequisitonApiExMstID,
                                t.RequisitonApiExNo,
                                t.RequisitonApiExDate,
                                RequisitionFinalizeMstID = (int?)u.RequisitionFinalizeMstID,
                                t.Remarks
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object GetRequisitionDtlList(int mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dtlList = (from t in db.RequisitionApiExDtls
                               join u in db.ItemTypeInfoes on t.ItemTypeCode equals u.ItemTypeCode
                               where t.RequisitonApiExMstID == mstId
                               select new
                               {
                                   t.RequisitonApiExMstID,
                                   t.RequisitonApiExDtlID,
                                   t.ItemTypeCode,
                                   u.ItemTypeName,
                                   t.ItemName,
                                   t.NoOfBactch,
                                   t.Qty,
                                   t.QtyPerBatch,
                                   t.Remarks,
                                   t.UnitMeasure,
                                   t.Specification,
                                   t.SapPrNo,
                                   t.SapPrDate,
                                   t.SapPrAskingDate,
                                   t.MicrobiologyStatus
                               }).ToList();

                return dtlList;
            }
        }

        public object GetItemListByType(string requisitonApiExNo, string projectno, int typeCode)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                if (requisitonApiExNo != null)
                {
                    var dtlListwithreqno = (from fm in db.FDInformProjectItemMsts
                                            join fd in db.FDInformProjectItemDtls on fm.InformProjectItemMstID equals fd.InformProjectItemMstID
                                            // join it in db.ItemTypeInfoes on fd.ItemTypeCode equals it.ItemTypeCode
                                            where fm.ProjectNo == projectno && fd.ItemTypeCode == typeCode
                                            && !(from rm in db.RequisitionApiExMsts
                                                 join rd in db.RequisitionApiExDtls on rm.RequisitonApiExMstID equals rd.RequisitonApiExMstID
                                                 where rd.ItemTypeCode == fd.ItemTypeCode && rd.ItemName == fd.ItemName && rm.RequisitonApiExNo == requisitonApiExNo
                                                 select rm.ProjectNo).Contains(fm.ProjectNo)
                                            select new
                                            {
                                                fd.ItemName
                                            }).ToList();

                    return dtlListwithreqno;
                }
                else
                {
                    var dtlList = (from fm in db.FDInformProjectItemMsts
                                   join fd in db.FDInformProjectItemDtls on fm.InformProjectItemMstID equals fd.InformProjectItemMstID
                                   // join it in db.ItemTypeInfoes on fd.ItemTypeCode equals it.ItemTypeCode
                                   where fm.ProjectNo == projectno && fd.ItemTypeCode == typeCode
                                   //&& !(from rm in db.RequisitionApiExMsts
                                   //    join rd in db.RequisitionApiExDtls on rm.RequisitonApiExMstID equals rd.RequisitonApiExMstID
                                   //    where rd.ItemTypeCode== fd.ItemTypeCode &&  rd.ItemName == fd.ItemName
                                   //     select rm.ProjectNo).Contains(fm.ProjectNo)
                                   select new
                                   {
                                       fd.ItemName
                                   }).ToList();

                    return dtlList;
                }
            }
        }
    }
}