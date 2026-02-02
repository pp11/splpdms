using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PurchaseReqToolsDAO : ReturnData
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
                                }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                    return list;
                }

                var listB = (from t in db.ProjectApprovalMsts
                             join u in db.ProposalUnitSelectionMsts on t.ProposalNo equals u.ProposalNo
                             join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                             join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                             select new
                             {
                                 x.ProjectNo,
                                 x.GenericStrength,
                                 x.DosageName,
                                 x.Department,
                                 t.CompanyCode
                             }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return listB;
            }
        }

        public bool SaveRequsition(RequisitionToolsMst mst, List<RequisitionToolsDtl> dtls, string formName, string deptName)
        {
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.RequisitionToolsMstID == 0)
                    {
                        var todayDate = DateTime.Now.ToString("yyMM");
                        string qry = "SELECT COUNT(*) COUNT FROM RequisitionToolsMst WHERE FORMAT(RequisitionToolsDate,'yyMM')  = '" + todayDate + "'";
                        DataTable countList = _dh.GetDataTable(qry);
                        int mxId = Convert.ToInt32(countList.Rows[0]["COUNT"]);
                        //int mxId = db.RequisitionToolsMsts.Select(s => s.RequisitionToolsNo).Count();
                        string reqNo = "PRAT" + DateTime.Now.ToString("yyMM") + (mxId + 1).ToString("000");
                        mst.RequisitionToolsNo = reqNo;
                        mst.RequisitionToolsDate = DateTime.Now;

                        mst.RaisedBy = userId.ToString();
                        mst.DepartmentCode = dptCode;
                        db.RequisitionToolsMsts.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.RequisitionToolsMsts.Where(w => w.RequisitionToolsMstID == mst.RequisitionToolsMstID);
                        foreach (var item in cols)
                        {
                            item.Remarks = mst.Remarks;
                        }

                        db.SaveChanges();
                    }

                    MaxID = mst.RequisitionToolsMstID.ToString();
                    MaxCode = mst.RequisitionToolsNo;
                    _adt.InsertAudit("frmPurchaseReqTools", "RequisitionToolsMst", IUMode, mst.ProjectNo, mst.RequisitionToolsMstID);

                    var minDate = (from a in db.RequisitionToolsMsts
                                   where a.ProjectNo == mst.ProjectNo
                                   && a.DepartmentCode == dptCode
                                   select a.RequisitionToolsDate).Min();

                    var maxDate = (from a in db.RequisitionToolsMsts
                                   where a.ProjectNo == mst.ProjectNo
                                   && a.DepartmentCode == dptCode
                                   select a.RequisitionToolsDate).Max();

                    int Requisition = (from a in db.RequisitionToolsMsts
                                       where a.ProjectNo == mst.ProjectNo
                                       && a.DepartmentCode == dptCode
                                       select a.RequisitionToolsNo).Count();

                    var DepShortName = (from a in db.DepartmentInfoes
                                        where a.DepartmentCode == dptCode
                                        select new { a.ShortName }).FirstOrDefault();

                    String depName = DepShortName.ShortName;

                    var status = " No. of Requisition Raise : " + Requisition;

                    _adt.InsertProjectDeptActivityStatus(mst.ProjectNo, "", formName, depName, minDate, maxDate, status, userId.ToString(), mst.RequisitionToolsMstID);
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
                    var del = (from y in db.RequisitionToolsDtls
                               where y.RequisitionToolsMstID == mst.RequisitionToolsMstID
                               select y).ToList();

                    if (del.Count > 0)
                    {
                        db.RequisitionToolsDtls.RemoveRange(del);
                        db.SaveChanges();
                    }
                    if (dtls != null)
                    {
                        foreach (var fdDtl in dtls)
                        {
                            if (String.IsNullOrEmpty(fdDtl.RequisitonToolsDtlCode))
                            {
                                fdDtl.RequisitonToolsDtlCode = mst.RequisitionToolsMstID + "_" + DateTime.Now.ToString("ddMMyyhhmmssfff");
                            }

                            fdDtl.RequisitionToolsMstID = mst.RequisitionToolsMstID;
                            db.RequisitionToolsDtls.Add(fdDtl);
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
                var list = (from t in db.RequisitionToolsMsts
                            join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                            join d in db.DepartmentInfoes on t.DepartmentCode equals d.DepartmentCode
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            join u in db.TSDRequisitionFinalizeMsts on t.RequisitionToolsNo equals u.RequisitionNo into requisitionFinal
                            from u in requisitionFinal.DefaultIfEmpty()
                            where
                            //!(from u in db.TSDRequisitionFinalizeMsts select u.RequisitionNo).Contains(t.RequisitionToolsNo)
                            //&&
                            r.EmployeeID == empId && t.DepartmentCode == dptCode
                            select new
                            {
                                x.ProjectNo,
                                x.GenericStrength,
                                x.DosageName,
                                x.Department,
                                //t.CompanyCode,
                                t.RequisitionToolsMstID,
                                t.RequisitionToolsDate,
                                t.RequisitionToolsNo,
                                t.Remarks,
                                d.DepartmentName,
                                RequisitionFinalizeMstID = (int?)u.RequisitionFinalizeMstID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object GetRequisitionDtlList(int mstId)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var dtlList = (from t in db.RequisitionToolsDtls
                               join u in db.ItemTypeInfoes on t.ItemTypeCode equals u.ItemTypeCode
                               where t.RequisitionToolsMstID == mstId
                               select new
                               {
                                   t.RequisitionToolsMstID,
                                   t.RequisitonToolsDtlID,
                                   t.RequisitonToolsDtlCode,
                                   t.ItemTypeCode,
                                   u.ItemTypeName,
                                   t.ItemName,
                                   t.UrsStatus,
                                   t.Qty,
                                   t.UrsApprovedDate,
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