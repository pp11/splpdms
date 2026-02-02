using PDMS.Common;
using PDMS.Models;
using System;
using System.Linq;
using System.Web;

namespace PDMS.Areas.TSD.DAO
{
    public class PriceApprovalFinalizeDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            string deptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from t in db.TSDReqPriceApprovalMsts
                            join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            where !(from u in db.TSDReqPriceApprovalDtls
                                    where u.DepartmentCode == deptCode && u.ReqPriceApprovalMstID == t.ReqPriceApprovalMstID
                                    select u.ReqPriceApprovalMstID).Contains(t.ReqPriceApprovalMstID)
                                  && r.EmployeeID == empId
                            select new
                            {
                                x.ProjectNo,
                                x.GenericStrength,
                                x.DosageName,
                                x.Department
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object GetRequisitionList(string projNo)
        {
            string deptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from t in db.TSDReqPriceApprovalMsts
                                //join xd in db.ItemTypeInfoes on t.ItemTypeCode equals xd.ItemTypeCode
                            join xd in db.VW_RequisitionDetails on t.RequisitionNo equals xd.RequisitionNo
                            join c in db.CurrencyInfoes on t.Currency equals c.CurrencyCode
                            where t.ProjectNo == projNo &&
                                  !(from u in db.TSDReqPriceApprovalDtls
                                    //where u.DepartmentCode == deptCode && u.ReqPriceApprovalMstID == t.ReqPriceApprovalMstID
                                    where u.DepartmentCode == deptCode 
                                    select u.ReqPriceApprovalMstID).Contains(t.ReqPriceApprovalMstID)
                                  && t.ItemTypeCode == xd.ItemTypeCode && t.ItemName == xd.ItemName
                            select new
                            {
                                t.ReqPriceApprovalMstID,
                                t.Remarks,
                                t.UnitPrice,
                                t.FinalizeNo,
                                t.FinalizeDate,
                                t.RequisitionNo,
                                t.RequisitionDate,
                                t.UnitMeasure,
                                t.MOQ,
                                t.Qty,
                                t.ItemName,
                                t.ItemTypeCode,
                                xd.ItemTypeName,
                                xd.Specification,
                                Currency=c.CurrencyName
                            }).ToList();

                return list;
            }
        }

        public bool SaveData(TSDReqPriceApprovalDtl dtl, string formName, string deptName,string ProjectNo)
        {
            string usrid = HttpContext.Current.Session["empID"].ToString();
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (dtl.ReqPriceApprovalDtlID == 0)
                    {
                        var splRole = db.FrmSpclRoles.FirstOrDefault(f => f.DepartmentCode == dptCode);

                        IUMode = "I";

                        dtl.EmployeecCode = usrid;
                        dtl.DepartmentCode = dptCode;
                        dtl.ApprovalDate = DateTime.Now;

                        if (splRole != null)
                        {
                            dtl.Slno = splRole.SlNo;
                            dtl.HeadOfDept = splRole.RoleName;
                        }

                        db.TSDReqPriceApprovalDtls.Add(dtl);
                        db.SaveChanges();

                        MaxID = dtl.ReqPriceApprovalDtlID.ToString();
                        MaxCode = dtl.ReqPriceApprovalDtlID.ToString();
                        _adt.InsertAudit("frmPriceApprovalFinal", "TSDReqPriceApprovalDtl", IUMode, ProjectNo, dtl.ReqPriceApprovalDtlID);

                        // Start Activity Status Info

                        var vProjectNo = (from a in db.TSDReqPriceApprovalMsts
                                          join b in db.TSDReqPriceApprovalDtls on a.ReqPriceApprovalMstID equals b.ReqPriceApprovalMstID
                                          where b.ReqPriceApprovalDtlID == dtl.ReqPriceApprovalDtlID
                                          select new { a.ProjectNo }).FirstOrDefault();

                        String projectNo = vProjectNo.ProjectNo;

                        var minDate = (from a in db.TSDReqPriceApprovalMsts
                                       join b in db.TSDReqPriceApprovalDtls on a.ReqPriceApprovalMstID equals b.ReqPriceApprovalMstID
                                       where b.ReqPriceApprovalDtlID == dtl.ReqPriceApprovalDtlID
                                       select b.ApprovalDate).Min();
                        //DateTime MinDate = DateTime.ParseExact(minDate?.ToString(), "M/d/yyyy", CultureInfo.InvariantCulture);

                        var maxDate = (from a in db.TSDReqPriceApprovalMsts
                                       join b in db.TSDReqPriceApprovalDtls on a.ReqPriceApprovalMstID equals b.ReqPriceApprovalMstID
                                       where b.ReqPriceApprovalDtlID == dtl.ReqPriceApprovalDtlID
                                       select b.ApprovalDate).Max();
                        //DateTime MaxDate = DateTime.ParseExact(maxDate?.ToString(), "d/M/yyyy", CultureInfo.InvariantCulture);

                        var initailApprovalStatus = (from a in db.TSDReqPriceApprovalMsts
                                                     where a.ProjectNo == projectNo
                                                     select a.ProjectNo).Count();

                        //var fialApprovalStatus = (from a in db.TSDReqPriceApprovalMsts
                        //                  join b in db.TSDReqPriceApprovalDtls on a.ReqPriceApprovalMstID equals b.ReqPriceApprovalMstID
                        //                          where a.ProjectNo == projectNo
                        //                          && b.ApprovalStatus== "Approved"
                        //                  select a.ProjectNo).Count();

                        var empList = (from a in db.TSDReqPriceApprovalMsts
                                       join b in db.TSDReqPriceApprovalDtls on a.ReqPriceApprovalMstID equals b.ReqPriceApprovalMstID
                                       join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                                       join d in db.DepartmentInfoes on b.DepartmentCode equals d.DepartmentCode
                                       where a.ProjectNo == projectNo && b.ApprovalStatus == "Approved"
                                       select new
                                       {
                                           d.ShortName
                                       }).ToList().Distinct();

                        var status = "";
                        var fialApprovalStatus = "";

                        if (empList.Count() > 0)
                        {
                            foreach (var item in empList)
                            {
                                if (status == "")
                                {
                                    status = item.ShortName;
                                }
                                else
                                {
                                    status = status + ',' + item.ShortName;
                                }
                            }

                            fialApprovalStatus = "Price Approved by" + " " + status;
                        }
                        else
                        {
                            fialApprovalStatus = "Not Approved";
                        }

                        _adt.InsertActivityStatus(projectNo, "", formName, deptName, minDate, maxDate, initailApprovalStatus + " Item(s) price initiation complete, " + fialApprovalStatus, usrid, dtl.ReqPriceApprovalDtlID);

                        //End Activity Status Info
                    }
                    else
                    {
                        IUMode = "U";

                        var updt = db.TSDReqPriceApprovalDtls.FirstOrDefault(x => x.ReqPriceApprovalDtlID == dtl.ReqPriceApprovalDtlID);

                        if (updt != null)
                        {
                            updt.Comments = dtl.Comments;
                            db.SaveChanges();

                            MaxID = dtl.ReqPriceApprovalDtlID.ToString();
                            MaxCode = dtl.ReqPriceApprovalDtlID.ToString();
                            _adt.InsertAudit("frmPriceApprovalFinal", "TSDReqPriceApprovalDtl", IUMode, "", dtl.ReqPriceApprovalDtlID);
                        }
                    }
                    return true;
                }
                catch (Exception)
                {
                    return false;
                }
            }
        }

        public object GetApprovalList()
        {
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();

            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from dt in db.TSDReqPriceApprovalDtls
                            join t in db.TSDReqPriceApprovalMsts on dt.ReqPriceApprovalMstID equals t.ReqPriceApprovalMstID
                            //join xd in db.ItemTypeInfoes on t.ItemTypeCode equals xd.ItemTypeCode
                            join xd in db.VW_RequisitionDetails on t.RequisitionNo equals xd.RequisitionNo
                            join u in db.VW_ProductInfo on t.ProjectNo equals u.ProjectNo
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            //join bl in db.BlockListNocInfoes on new {t.RequisitionNo, t.ItemName } equals new {bl.RequisitionNo, bl.ItemName } into blockListGrp
                            //from bl in blockListGrp.DefaultIfEmpty()
                            where dt.DepartmentCode == dptCode
                            //&& (dt.ApprovalStatus != "" && dt.ApprovalStatus != "NotApproved")
                            //&& !(from bl in db.BlockListNocInfoes where bl.RequisitionNo == t.RequisitionNo && bl.ItemName == t.ItemName select bl.RequisitionNo).Contains(t.RequisitionNo)
                            && r.EmployeeID == empId && t.ItemTypeCode == xd.ItemTypeCode && t.ItemName == xd.ItemName
                            select new
                            {
                                dt.ReqPriceApprovalDtlID,
                                dt.ApprovalStatus,
                                dt.ApprovalDate,
                                dt.Comments,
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
                                xd.Specification,
                                xd.ItemTypeName,
                                //BlockListNocID=(int?)bl.BlockListNocID,
                                t.UnitPrice,
                                t.Currency
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object IsPOExist(string finalizeNo, string itemTypeCode, string itemName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intItemTypeCode = Convert.ToInt32(itemTypeCode);
                var emList = (from pm in db.PoMsts
                              join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                              where pm.FinalizeNo == finalizeNo && pd.ItemTypeCode == intItemTypeCode && pd.ItemName == itemName
                              select new
                              {
                                  pm.PoMstID
                              }).ToList();

                return emList;
            }
        }
    }
}