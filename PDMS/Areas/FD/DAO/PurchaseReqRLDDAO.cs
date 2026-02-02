using PDMS.Common;
using PDMS.Models;
using System;
using System.Data;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PurchaseReqRLDDAO : ReturnData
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

        public bool SaveRequsition(RequisitionRld mst, string formName, string deptName)
        {
            //Random rnd = new Random();
            //int rndno = rnd.Next(1000, 9999);
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);
            string dptCode = HttpContext.Current.Session["DepartmentCode"].ToString();
            //string companyCode = HttpContext.Current.Session["CompanyCode"].ToString();
            //string reqNo = "RRL-" + Convert.ToInt32(dptCode) + DateTime.Now.ToString("yyMM") + rndno;
            IUMode = "I";
            using (PDMSEntities db = new PDMSEntities())
            {
                try
                {
                    if (mst.RequisitionRldID == 0)
                    {
                        var todayDate = DateTime.Now.ToString("yyMM");
                        string qry = "SELECT COUNT(*) COUNT FROM RequisitionRld WHERE FORMAT(RequisitionRldDate,'yyMM')  = '" + todayDate + "'";
                        DataTable countList = _dh.GetDataTable(qry);
                        int mxId = Convert.ToInt32(countList.Rows[0]["COUNT"]);
                        //int mxId = db.RequisitionRlds.Select(s => s.RequisitionRldNo).Count();
                        string reqNo = "PRRD" + DateTime.Now.ToString("yyMM") + (mxId + 1).ToString("000");
                        mst.RequisitionRldNo = reqNo;
                        mst.RequisitionRldDate = DateTime.Now;

                        mst.RaisedBy = userId.ToString();
                        mst.DepartmentCode = dptCode;
                        //mst.CompanyCode = companyCode;
                        db.RequisitionRlds.Add(mst);
                        db.SaveChanges();
                    }
                    else
                    {
                        IUMode = "U";

                        var cols = db.RequisitionRlds.Where(w => w.RequisitionRldID == mst.RequisitionRldID);
                        foreach (var item in cols)
                        {
                            item.BrandName = mst.BrandName;
                            item.CompanyCode = mst.CompanyCode;
                            item.Manufacturer = mst.Manufacturer;
                            item.MasterRemarks = mst.MasterRemarks;
                            item.ModeOfPackaging = mst.ModeOfPackaging;
                            item.NdcNo = mst.NdcNo;
                            item.Origin = mst.Origin;
                            item.Purpose = mst.Purpose;
                            item.QtyPerLot = mst.QtyPerLot;
                            item.Remarks = mst.Remarks;
                            item.RequiredNoOfLot = mst.RequiredNoOfLot;
                            item.SapPrNo = mst.SapPrNo;
                            item.SapPrDate = mst.SapPrDate;
                            item.ShelfLife = mst.ShelfLife;
                            item.StorageCondition = mst.StorageCondition;
                            item.UnitMeasure = mst.UnitMeasure;
                        }

                        db.SaveChanges();
                    }

                    MaxID = mst.RequisitionRldID.ToString();
                    MaxCode = mst.RequisitionRldNo;
                    _adt.InsertAudit("frmPurchaseReqRLD", "RequisitionRld", IUMode, mst.ProjectNo, mst.RequisitionRldID);

                    var minDate = (from a in db.RequisitionRlds
                                   where a.ProjectNo == mst.ProjectNo
                                   && a.DepartmentCode == dptCode
                                   select a.RequisitionRldDate).Min();

                    var maxDate = (from a in db.RequisitionRlds
                                   where a.ProjectNo == mst.ProjectNo
                                   && a.DepartmentCode == dptCode
                                   select a.RequisitionRldDate).Max();

                    int Requisition = (from a in db.RequisitionRlds
                                       where a.ProjectNo == mst.ProjectNo
                                       && a.DepartmentCode == dptCode
                                       select a.RequisitionRldNo).Count();

                    var DepShortName = (from a in db.DepartmentInfoes
                                        where a.DepartmentCode == dptCode
                                        select new { a.ShortName }).FirstOrDefault();

                    String depName = DepShortName.ShortName;

                    var status = " No. of Requisition Raise : " + Requisition;

                    _adt.InsertProjectDeptActivityStatus(mst.ProjectNo, "", formName, depName, minDate, maxDate, status, userId.ToString(), mst.RequisitionRldID);
                }
                catch (Exception ex)
                {
                    if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                    {
                        IUMode = "Unique";
                        return false;
                    }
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
                var list = (from t in db.RequisitionRlds
                            join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            join d in db.DepartmentInfoes on t.DepartmentCode equals d.DepartmentCode
                            join u in db.TSDRequisitionFinalizeMsts on t.RequisitionRldNo equals u.RequisitionNo into requisitionFinal
                            from u in requisitionFinal.DefaultIfEmpty()
                            where
                                  //!(from u in db.TSDRequisitionFinalizeMsts select u.RequisitionNo).Contains(t.RequisitionRldNo)
                                  //  &&
                                  r.EmployeeID == empId && t.DepartmentCode == dptCode
                            select new
                            {
                                t.BrandName,
                                t.CompanyCode,
                                t.Manufacturer,
                                t.MasterRemarks,
                                t.ModeOfPackaging,
                                d.DepartmentName,
                                t.NdcNo,
                                CountryName = t.Origin,
                                t.Purpose,
                                t.QtyPerLot,
                                t.Remarks,
                                t.RequiredNoOfLot,
                                t.SapPrNo,
                                t.SapPrDate,
                                t.ShelfLife,
                                t.StorageCondition,
                                t.UnitMeasure,
                                t.RequisitionRldNo,
                                t.RequisitionRldDate,
                                t.RequisitionRldID,
                                x.ProjectNo,
                                x.GenericStrength,
                                x.DosageName,
                                x.Department,
                                RequisitionFinalizeMstID = (int?)u.RequisitionFinalizeMstID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object GetProjectListForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from t in db.RequisitionRlds
                            join x in db.VW_ProductInfo on t.ProjectNo equals x.ProjectNo
                            join r in db.EmpProjectMappings on t.ProjectNo equals r.ProjectNo
                            join d in db.DepartmentInfoes on t.DepartmentCode equals d.DepartmentCode
                            join u in db.TSDRequisitionFinalizeMsts on t.RequisitionRldNo equals u.RequisitionNo into requisitionFinal
                            from u in requisitionFinal.DefaultIfEmpty()
                            //where
                                  //!(from u in db.TSDRequisitionFinalizeMsts select u.RequisitionNo).Contains(t.RequisitionRldNo)
                                  //  &&
                                  //r.EmployeeID == empId && t.DepartmentCode == dptCode
                            select new
                            {
                                t.BrandName,
                                t.CompanyCode,
                                t.Manufacturer,
                                t.MasterRemarks,
                                t.ModeOfPackaging,
                                d.DepartmentName,
                                t.NdcNo,
                                CountryName = t.Origin,
                                t.Purpose,
                                t.QtyPerLot,
                                t.Remarks,
                                t.RequiredNoOfLot,
                                t.SapPrNo,
                                t.SapPrDate,
                                t.ShelfLife,
                                t.StorageCondition,
                                t.UnitMeasure,
                                t.RequisitionRldNo,
                                t.RequisitionRldDate,
                                t.RequisitionRldID,
                                x.ProjectNo,
                                x.GenericStrength,
                                x.DosageName,
                                x.Department,
                                RequisitionFinalizeMstID = (int?)u.RequisitionFinalizeMstID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}