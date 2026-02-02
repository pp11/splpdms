using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PurchaseReqPackagingDAO : ReturnData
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
                else
                {
                    var list = (from t in db.ProjectApprovalMsts
                                join u in db.ProposalUnitSelectionMsts on t.ProposalNo equals u.ProposalNo
                                join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                                join p in db.ProjectApprovalMsts on t.ProjectNo equals p.ProjectNo
                                join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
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
            }
        }

        public bool SaveRequsition(RequisitionPkgMst mst, List<RequisitionPkgDtl> dtls, string formName, string deptName)
        {
            // Random rnd = new Random();
            // int rndno = rnd.Next(1000, 9999);
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            //string companyCode = HttpContext.Current.Session["CompanyCode"].ToString();
            //string reqNo = "RPK-" + Convert.ToInt32(dptCode) + DateTime.Now.ToString("yyMM") + rndno;
            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.RequisitionPkgMstID == 0)
                    {
                        var todayDate = DateTime.Now.ToString("yyMM");
                        string qry = "SELECT COUNT(*) COUNT FROM RequisitionPkgMst WHERE FORMAT(RequisitionPkgDate,'yyMM')  = '" + todayDate + "'";
                        DataTable countList = _dh.GetDataTable(qry);
                        int mxId = Convert.ToInt32(countList.Rows[0]["COUNT"]);
                        //int mxId = db.RequisitionPkgMsts.Select(s => s.RequisitionPkgNo).Count();
                        string reqNo = "PRPM" + DateTime.Now.ToString("yyMM") + (mxId + 1).ToString("000");
                        mst.RequisitionPkgNo = reqNo;
                        mst.RequisitionPkgDate = DateTime.Now;

                        mst.RaisedBy = userId.ToString();
                        mst.DepartmentCode = dptCode;
                        //mst.CompanyCode = companyCode;
                        db.RequisitionPkgMsts.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.RequisitionPkgMsts.Where(w => w.RequisitionPkgMstID == mst.RequisitionPkgMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                        }

                        db.SaveChanges();
                    }

                    MaxID = mst.RequisitionPkgMstID.ToString();
                    MaxCode = mst.RequisitionPkgNo;
                    _adt.InsertAudit("frmPurchaseReqPacking", "RequisitionPkgMst", IUMode, mst.ProjectNo, mst.RequisitionPkgMstID);

                    var minDate = (from a in db.RequisitionPkgMsts
                                   where a.ProjectNo == mst.ProjectNo
                                   && a.DepartmentCode == dptCode
                                   select a.RequisitionPkgDate).Min();

                    var maxDate = (from a in db.RequisitionPkgMsts
                                   where a.ProjectNo == mst.ProjectNo
                                   && a.DepartmentCode == dptCode
                                   select a.RequisitionPkgDate).Max();

                    int Requisition = (from a in db.RequisitionPkgMsts
                                       where a.ProjectNo == mst.ProjectNo
                                       && a.DepartmentCode == dptCode
                                       select a.RequisitionPkgNo).Count();

                    var DepShortName = (from a in db.DepartmentInfoes
                                        where a.DepartmentCode == dptCode
                                        select new { a.ShortName }).FirstOrDefault();

                    String depName = DepShortName.ShortName;

                    var status = " No. of Requisition Raise : " + Requisition;

                    _adt.InsertProjectDeptActivityStatus(mst.ProjectNo, "", formName, depName, minDate, maxDate, status, userId.ToString(), mst.RequisitionPkgMstID);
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
                    var del = (from y in db.RequisitionPkgDtls
                               where y.RequisitionPkgMstID == mst.RequisitionPkgMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.RequisitionPkgDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            fdDtl.RequisitionPkgMstID = mst.RequisitionPkgMstID;
                            db.RequisitionPkgDtls.Add(fdDtl);
                            db.SaveChanges();
                        }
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
                var list = (from t in db.RequisitionPkgMsts
                            join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                            join d in db.DepartmentInfoes on t.DepartmentCode equals d.DepartmentCode
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            join u in db.TSDRequisitionFinalizeMsts on t.RequisitionPkgNo equals u.RequisitionNo into requisitionFinal
                            from u in requisitionFinal.DefaultIfEmpty()
                            where
                                //!(from u in db.TSDRequisitionFinalizeMsts select u.RequisitionNo).Contains(t.RequisitionRldNo)
                                //  &&
                                r.EmployeeID == empId && t.DepartmentCode == dptCode
                            select new
                            {
                                x.ProjectNo,
                                x.GenericStrength,
                                x.Department,
                                x.DosageName,
                                d.DepartmentName,
                                //t.CompanyCode,
                                t.RequisitionPkgMstID,
                                t.RequisitionPkgDate,
                                t.RequisitionPkgNo,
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
                var dtlList = (from t in db.RequisitionPkgDtls
                               where t.RequisitionPkgMstID == mstId
                               select new
                               {
                                   t.RequisitionPkgMstID,
                                   t.RequisitionPkgDtlID,
                                   t.ItemName,
                                   t.Qty,
                                   t.Remarks,
                                   t.UnitMeasure,
                                   t.Specification,
                                   t.SapPrNo,
                                   t.SapPrDate
                               }).ToList();
                return dtlList;
            }
        }
    }
}