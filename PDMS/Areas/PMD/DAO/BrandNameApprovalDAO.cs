using PDMS.Common;
using PDMS.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class BrandNameApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from a in db.GanttChartMsts
                            join b in db.GanttChartDtls on a.GanttChartMstID equals b.GanttChartMstID
                            join c in db.GanttChartApprovalDtls on a.GanttChartMstID equals c.GanttChartID
                            join d in db.VW_ProductInfo on a.ProjectNo equals d.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where !(from x in db.PMDBrandApprovals select x.ProjectNo).Contains(a.ProjectNo)
                            && e.EmployeeID == empId
                            && a.ProjectNo == d.ProjectNo
                            && a.ProjectNo == e.ProjectNo
                            && c.ApprovalStatus == "Approved"
                            select new
                            {
                                a.ProjectNo,
                                d.GenericStrength,
                                d.DosageName
                            }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return list;
            }
        }

        public bool InsertOrUpdateData(PMDBrandApproval branbdMst, List<PMDBrandApprovalMarketedBrand> BrandMarketed, List<PMDBrandApprovalProposedBrand> BrandProposed, string formName, string deptName)
        {
            //return false;
            bool isTrue = false;
            int userId = Convert.ToInt32(HttpContext.Current.Session["empID"]);

            IUMode = "I";

            if (branbdMst.BrandApprovalMstID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        //tfrMstDb.TfrDate = DateTime.Today;
                        //tfrMstDb.PreparedDate = DateTime.Today;
                        //tfrMstDb.PreparedBy = userId.ToString();
                        obj.PMDBrandApprovals.Add(branbdMst);
                        obj.SaveChanges();

                        MaxID = branbdMst.BrandApprovalMstID.ToString();

                        _adt.InsertAudit("frmBrandNameApproval", "PMDBrandApproval", IUMode, branbdMst.ProjectNo, userId);

                        var enteredBy = userId.ToString();
                        DateTime enteredate = DateTime.Now;
                        _adt.InsertActivityStatus(branbdMst.ProjectNo, "", formName, deptName, enteredate, branbdMst.ApprovalDate, branbdMst.Status, enteredBy, branbdMst.BrandApprovalMstID);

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
            else
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        IUMode = "U";
                        db.PMDBrandApprovals.Attach(branbdMst);
                        var entry = db.Entry(branbdMst);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Status).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.ApprovedBrandName).IsModified = true;
                        entry.Property(e => e.ApprovalDate).IsModified = true;
                        db.SaveChanges();
                        MaxID = branbdMst.BrandApprovalMstID.ToString();
                        _adt.InsertAudit("frmBrandNameApproval", "PMDBrandApproval", IUMode, branbdMst.ProjectNo, userId);

                        var enteredBy = userId.ToString();
                        DateTime enteredate = DateTime.Now;
                        _adt.InsertActivityStatus(branbdMst.ProjectNo, "", formName, deptName, enteredate, branbdMst.ApprovalDate, branbdMst.Status, enteredBy, branbdMst.BrandApprovalMstID);

                        isTrue = true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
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
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        var x = (from y in obj.PMDBrandApprovalMarketedBrands
                                 where y.BrandApprovalMstID == branbdMst.BrandApprovalMstID
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            obj.PMDBrandApprovalMarketedBrands.RemoveRange(x);
                            obj.SaveChanges();
                        }
                        if (BrandMarketed != null)
                        {
                            foreach (var Rec in BrandMarketed)
                            {
                                Rec.BrandApprovalMstID = branbdMst.BrandApprovalMstID;
                                obj.PMDBrandApprovalMarketedBrands.Add(Rec);
                                obj.SaveChanges();
                            }
                        }
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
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
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        var x = (from y in obj.PMDBrandApprovalProposedBrands
                                 where y.BrandApprovalMstID == branbdMst.BrandApprovalMstID
                                 select y).ToList();
                        if (x.Count > 0)
                        {
                            obj.PMDBrandApprovalProposedBrands.RemoveRange(x);
                            obj.SaveChanges();
                        }
                        if (BrandProposed != null)
                        {
                            foreach (var Rec in BrandProposed)
                            {
                                Rec.BrandApprovalMstID = branbdMst.BrandApprovalMstID;
                                obj.PMDBrandApprovalProposedBrands.Add(Rec);
                                obj.SaveChanges();
                            }
                        }
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                        else
                        {
                            isTrue = false;
                        }
                    }
                }
            }
            return isTrue;
        }

        internal object SearchProposedBrand(string brandApprovalMstID)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intBrandApprovalMstID = Convert.ToInt32(brandApprovalMstID);
                var list = (from b in db.PMDBrandApprovalProposedBrands
                            where b.BrandApprovalMstID == intBrandApprovalMstID

                            select new
                            {
                                b.BrandName,
                                b.Explanation,
                                b.BanglaName
                            }).ToList();

                return list;
            }
        }

        internal object SearchMarketedBrand(string brandApprovalMstID)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int intBrandApprovalMstID = Convert.ToInt32(brandApprovalMstID);

                var list = (from b in db.PMDBrandApprovalMarketedBrands
                            where b.BrandApprovalMstID == intBrandApprovalMstID
                            select new
                            {
                                b.MarketType,
                                b.CompanyName,
                                b.BrandName
                            }).ToList();

                return list;
            }
        }

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.PMDBrandApprovals
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.BrandApprovalMstID,
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                a.ApprovedBrandName,
                                a.ApprovalDate,
                                a.Status,
                                a.Remarks
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }

        public object GetBrandNameApprovalRpt()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.PMDBrandApprovals
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join u in db.ProjectApprovalMsts on b.ProjectNo equals u.ProjectNo
                            join cmp in db.CompanyInfoes on u.CompanyCode equals cmp.CompanyCode
                            join unt in db.CompUnitInfoes on u.CompUnitCode equals unt.CompUnitCode
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.BrandApprovalMstID,
                                a.ProjectNo,
                                cmp.CompanyName,
                                unt.CompUnitName,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.ApprovedBrandName,
                                a.ApprovalDate,
                                a.Status,
                                a.Remarks
                            }).ToList();
                return list;
            }
        }
    }
}