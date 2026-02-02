using PDMS.Areas.FD.Models;

//using PDMS.Areas.FD.Models;
using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class POReceivedInfoDAO : ReturnData
    {
        public AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectListForPOReceivedInfo()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                var allProject = (from pm in db.PoMsts
                                  join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                                  join vp in db.VW_ProductInfo on pm.ProjectNo equals vp.ProjectNo
                                  join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                                  join r in db.EmpProjectMappings on pm.ProjectNo equals r.ProjectNo
                                  where !(from pr in db.PoReceiveInfoes
                                          where pd.ItemTypeCode == pr.ItemTypeCode
                                               && pd.ItemName == pr.ItemName && pm.PoNo == pr.PoNo
                                          select pr.ProjectNo).Contains(pm.ProjectNo)
                                        && r.EmployeeID == empId
                                        && vr.DepartmentCode == departmentCode
                                  select new
                                  {
                                      pm.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department
                                      //vr.RequisitionNo,
                                      //vr.RequisitionDate,
                                  }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                //var allProject = (from pm in db.PoMsts
                //                  join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                //                  join vp in db.VW_ProductInfo on pm.ProjectNo equals vp.ProjectNo
                //                  //join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                //                  //                     where !(from pm in db.PoMsts
                //                  //                          where pm.ManufacturerName == cd.ManufacturerName
                //                  //&& pm.LocalAgentName == cd.LocalAgentName && pm.SupplierName == cd.SupplierName
                //                  //                          select pm.FinalizeNo).Contains(am.FinalizeNo)
                //                  select new
                //                  {
                //                      pm.ProjectNo,
                //                      vp.GenericStrength,
                //                      vp.DosageName
                //                      //vr.RequisitionNo,
                //                      //vr.RequisitionDate,
                //                      //vr.DepartmentName,
                //                      //pm.FinalizeNo,
                //                      //pm.FinalizeDate,
                //                      //pm.PoNo,
                //                      //pm.PoDate,
                //                      //pm.ManufacturerName,
                //                      //pm.SupplierName,
                //                      //pm.LocalAgentName,
                //                      //pm.CountryOfOrigin,
                //                      //pm.ProcurementType,
                //                      //pm.SCMShareDate,
                //                      //pm.PaymentMode,
                //                      //pm.Remarks
                //                  }).Distinct().ToList();
                //test
                return allProject;
            }
        }

        public object GetItemTypeListByProjectNo(string projectNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                //var v = "SELECT pd.ItemName, pd.ItemTypeCode, vr.ItemTypeName FROM "
                //        + "PoMst pm, PoDtl pd, VW_RequisitionDetails vr "
                //        + "where pm.PoMstID = pd.PoMstID "
                //        + "and pm.RequisitionNo = vr.RequisitionNo "
                //        + "and vr.ItemTypeName = 'Analytical Development Tools' "
                //        + "and pm.ProjectNo = '" + projectNo + "' "
                //        + "UNION ALL "
                //        + "SELECT q.ItemName, q.ItemTypeCode, vr.ItemTypeName FROM "
                //        + "QALogBookEntry q, VW_RequisitionDetails vr "
                //        + "  where  q.RequisitionNo = vr.RequisitionNo "
                //        + "and q.ProjectNo = '" + projectNo + "'";
                var allItemType = db.Database.SqlQuery<ItemNameInfo>(
                    "SELECT DISTINCT pd.ItemName, pd.ItemTypeCode, i.ItemTypeName,i.Status FROM "
                    + " PoMst pm, PoDtl pd, ItemTypeInfo i,VW_RequisitionDetails vr "
                    + " where pm.PoMstID = pd.PoMstID  and pm.RequisitionNo=vr.RequisitionNo"
                    + " and pd.ItemTypeCode = i.ItemTypeCode "
                    + " and i.ItemTypeName = 'Analytical Development Tools' "
                    + " and vr.DepartmentCode = '" + departmentCode + "' "
                    + " and pm.ProjectNo = '" + projectNo + "' "
                    + " and pm.PoNo NOT IN(SELECT pr.PoNo FROM PoReceiveInfo pr where pd.ItemTypeCode = pr.ItemTypeCode and pd.ItemName = pr.ItemName)  "
                    + " UNION ALL "
                    + " SELECT DISTINCT q.ItemName, q.ItemTypeCode, i.ItemTypeName,i.Status FROM "
                    + " QALogBookEntry q, ItemTypeInfo i,VW_RequisitionDetails vr "
                    + "  where q.RequisitionNo=vr.RequisitionNo and  q.ItemTypeCode = i.ItemTypeCode "
                    + " and q.ProjectNo = '" + projectNo + "' "
                    + " and vr.DepartmentCode = '" + departmentCode + "' "
                    + " and q.PoNo NOT IN (SELECT pr.PoNo FROM PoReceiveInfo pr where q.ItemTypeCode=pr.ItemTypeCode and q.ItemName=pr.ItemName)").ToList();

                return allItemType;
                //return null;
            }
        }

        public object GetPOInfo(string projectNo, string itemTypeCode, string itemName, string itemTypeName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intItemTypeCode = Convert.ToInt32(itemTypeCode);
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
                if (itemTypeName != "Analytical Development Tools")
                {
                    var allProject = (from q in db.QALogBookEntries
                                      join vr in db.VW_RequisitionDetails on q.RequisitionNo equals vr.RequisitionNo
                                      where q.ProjectNo == projectNo && vr.DepartmentCode == departmentCode && vr.ItemTypeCode == q.ItemTypeCode && vr.ItemName == q.ItemName
                                      && q.ItemTypeCode == intItemTypeCode && q.ItemName == itemName
                                      && !(from pr in db.PoReceiveInfoes
                                           where q.ItemTypeCode == pr.ItemTypeCode
                                              && q.ItemName == pr.ItemName
                                           select pr.PoNo).Contains(q.PoNo)

                                      select new
                                      {
                                          q.PoNo,
                                          q.PoDate,
                                          q.RequisitionNo,
                                          q.RequisitionDate,
                                          q.ItemTypeCode,
                                          q.ItemName,
                                          vr.ItemTypeName,
                                          Qty = q.ReceiveQty,
                                          vr.UnitMeasure,
                                          vr.Specification,
                                          q.LocalAgentName,
                                          q.ManufacturerName,
                                          q.SupplierName,
                                          q.QAControlNo
                                      }).Distinct().ToList();
                    return allProject;
                }
                else
                {
                    var allProject = (from pm in db.PoMsts
                                      join pd in db.PoDtls on pm.PoMstID equals pd.PoMstID
                                      join vr in db.VW_RequisitionDetails on pm.RequisitionNo equals vr.RequisitionNo
                                      //join q in db.QALogBookEntries on pm.PoNo equals q.PoNo into qaLogBook
                                      //from q in qaLogBook.DefaultIfEmpty()
                                      where pm.ProjectNo == projectNo && vr.DepartmentCode == departmentCode
                                                                      && pd.ItemTypeCode == intItemTypeCode
                                                                      && !(from pr in db.PoReceiveInfoes
                                                                           where pd.ItemTypeCode == pr.ItemTypeCode
                                                                             && pd.ItemName == pr.ItemName
                                                                           select pr.PoNo).Contains(pm.PoNo)

                                      select new
                                      {
                                          pm.PoNo,
                                          pm.PoDate,
                                          pm.RequisitionNo,
                                          pm.RequisitionDate,
                                          pd.ItemTypeCode,
                                          pd.ItemName,
                                          vr.ItemTypeName,
                                          pd.Qty,
                                          vr.Specification,
                                          pm.LocalAgentName,
                                          pm.ManufacturerName,
                                          pm.SupplierName,
                                          //q.QAControlNo
                                      }).Distinct().ToList();
                    return allProject;
                }
            }
        }

        public bool InsertOrUpdatePOReceivedInfo(PoReceiveInfo poReceiveInfo, string formName, string deptName)
        {
            bool isTrue = false;
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            string departmentCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            if (poReceiveInfo.PoReceiveID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "I";
                        poReceiveInfo.PoReceiveDate = DateTime.Now;
                        poReceiveInfo.ReceiveBy = HttpContext.Current.Session["empID"].ToString();
                        poReceiveInfo.DepartmentCode = departmentCode;
                        obj.PoReceiveInfoes.Add(poReceiveInfo);
                        obj.SaveChanges();
                        MaxID = poReceiveInfo.PoReceiveID.ToString();
                        _adt.InsertAudit("frmPOReceivedInfo", "poReceiveInfo", IUMode, poReceiveInfo.ProjectNo, poReceiveInfo.PoReceiveID);

                        var minDate = (from a in obj.PoReceiveInfoes
                                       where a.ProjectNo == poReceiveInfo.ProjectNo
                                       && a.DepartmentCode == departmentCode
                                       select a.PoDate).Min();

                        var maxDate = (from a in obj.PoReceiveInfoes
                                       where a.ProjectNo == poReceiveInfo.ProjectNo
                                       && a.DepartmentCode == departmentCode
                                       select a.PoDate).Max();

                        int Requisition = (from a in obj.PoReceiveInfoes
                                           where a.ProjectNo == poReceiveInfo.ProjectNo
                                           && a.DepartmentCode == departmentCode
                                           select a.PoNo).Count();

                        var DepShortName = (from a in obj.DepartmentInfoes
                                            where a.DepartmentCode == departmentCode
                                            select new { a.ShortName }).FirstOrDefault();

                        String depName = DepShortName.ShortName;

                        var status = " No. of purchase order received : " + Requisition;

                        _adt.InsertActivityStatus(poReceiveInfo.ProjectNo, "", formName, depName, minDate, maxDate, status, empId.ToString(), poReceiveInfo.PoReceiveID);

                        isTrue = true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException != null && ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
                        }

                        return false;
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
                        poReceiveInfo.DepartmentCode = departmentCode;
                        db.PoReceiveInfoes.Attach(poReceiveInfo);
                        var entry = db.Entry(poReceiveInfo);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.ReceiveQty).IsModified = true;
                        entry.Property(e => e.ReceiveBy).IsModified = true;
                        entry.Property(e => e.DepartmentCode).IsModified = true;
                        entry.Property(e => e.PoReceiveDate).IsModified = false;

                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();

                        //MaxCode = poReceiveInfo.ProposalNo;
                        MaxID = poReceiveInfo.PoReceiveID.ToString();
                        _adt.InsertAudit("frmPOReceivedInfo", "poReceiveInfo", IUMode, poReceiveInfo.ProjectNo, poReceiveInfo.PoReceiveID);

                        var minDate = (from a in db.PoReceiveInfoes
                                       where a.ProjectNo == poReceiveInfo.ProjectNo
                                       && a.DepartmentCode == departmentCode
                                       select a.PoDate).Min();

                        var maxDate = (from a in db.PoReceiveInfoes
                                       where a.ProjectNo == poReceiveInfo.ProjectNo
                                       && a.DepartmentCode == departmentCode
                                       select a.PoDate).Max();

                        int Requisition = (from a in db.PoReceiveInfoes
                                           where a.ProjectNo == poReceiveInfo.ProjectNo
                                           && a.DepartmentCode == departmentCode
                                           select a.PoNo).Count();

                        var DepShortName = (from a in db.DepartmentInfoes
                                            where a.DepartmentCode == departmentCode
                                            select new { a.ShortName }).FirstOrDefault();

                        String depName = DepShortName.ShortName;

                        var status = " No. of purchase order received : " + Requisition;

                        _adt.InsertActivityStatus(poReceiveInfo.ProjectNo, "", formName, depName, minDate, maxDate, status, empId.ToString(), poReceiveInfo.PoReceiveID);

                        isTrue = true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException != null && ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            isTrue = true;
                        }
                    }
                }
            }

            return isTrue;
        }

        public object GetPOReceivedInfoList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProject = (from pr in db.PoReceiveInfoes
                                  join pm in db.PoMsts on pr.PoNo equals pm.PoNo
                                  join vp in db.VW_ProductInfo on pm.ProjectNo equals vp.ProjectNo
                                  join vr in db.VW_RequisitionDetails on pr.RequisitionNo equals vr.RequisitionNo
                                  join r in db.EmpProjectMappings on pr.ProjectNo equals r.ProjectNo
                                  where pr.ItemTypeCode == vr.ItemTypeCode && pr.ItemName == vr.ItemName
                                                                            && r.EmployeeID == empId

                                  select new
                                  {
                                      pr.PoReceiveID,
                                      pm.ProjectNo,
                                      vp.GenericStrength,
                                      vp.DosageName,
                                      vp.Department,
                                      pr.PoNo,
                                      pr.PoDate,
                                      pr.RequisitionNo,
                                      pr.RequisitionDate,
                                      pr.ItemTypeCode,
                                      pr.ItemName,
                                      vr.ItemTypeName,
                                      pr.ReceiveQty,
                                      pr.PoQty,
                                      vr.UnitMeasure,
                                      vr.Specification,
                                      pm.LocalAgentName,
                                      pm.ManufacturerName,
                                      pm.SupplierName,
                                      pr.QAControlNo,
                                      pr.Remarks
                                  }).Distinct().ToList();
                return allProject;
            }
        }
    }
}