using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class ProductBriefDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from p in db.ProjectApprovalMsts
                            join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                            join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            where !(from x in db.ProductBriefs select x.ProjectNo).Contains(p.ProjectNo)
                            && r.EmployeeID == empId
                            && v.Department == department
                                  && p.ApprovalStatus == "Approved"
                            //orderby p.ProjectNo descending
                            select new
                            {
                                p.ProposalNo,
                                p.ProjectNo,
                                v.GenericStrength,
                                v.DosageName,
                                v.ProposalDate
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object GetProjectBriefList(string department)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from p in db.ProductBriefs
                                //join x in db.ProjectApprovalMsts on t.ProjectNo equals x.ProjectNo
                            join v in db.VW_ProductProposal on p.ProjectNo equals v.ProjectNo
                            join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                            join pa in db.ProductBriefApprovals on p.ProductBriefID equals pa.ProductBriefID into pBriefGrp
                            from pa in pBriefGrp.DefaultIfEmpty()
                                //where !(from pa in db.ProductBriefApprovals where pa.ApprovalStatus == "Approved" || pa.ApprovalStatus == "NotApproved" select pa.ProjectNo).Contains(p.ProjectNo)
                            where r.EmployeeID == empId
                            && v.Department == department
                            //orderby p.ProjectNo descending
                            select new
                            {
                                v.ProposalNo,
                                v.GenericStrength,
                                v.DosageName,
                                v.ProposalDate,
                                p.ProductBriefID,
                                p.ProjectNo,
                                p.ProposedBrandName,
                                p.DosageFormCode,
                                p.ShapeSize,
                                p.ColorProdDescription,
                                p.Flavour,
                                p.OtherProdDescription,
                                p.FormPrimaryPkg,
                                p.Material,
                                p.Type,
                                p.SizeVolumn,
                                p.Caps,
                                p.ColorContainer,
                                p.Printing,
                                p.AdditionalItem,
                                p.OtherContainer,
                                p.Lebel,
                                p.OtherPriPackaging,
                                p.InnerCarton,
                                p.InsertDS,
                                p.Leaflet,
                                p.OuterCarton,
                                p.OtherSecPackaging,
                                pa.ApprovalStatus,
                                p.AdditionalItemSecPackaging
                                // pa.ApprovalDate
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InsertOrUpdateProductBrief(ProductBrief mst, string formName, string deptName)
        {
            IUMode = "I";

            if (mst.ProductBriefID == 0)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                        obj.ProductBriefs.Add(mst);
                        obj.SaveChanges();

                        MaxID = mst.ProductBriefID.ToString();
                        MaxCode = mst.ProductBriefID.ToString();

                        _adt.InsertAudit("frmProductBrief", "ProductBrief", IUMode, mst.ProjectNo, mst.ProductBriefID);

                        var enteredBy = empId.ToString();
                        DateTime enteredDate = DateTime.Now;

                        _adt.InsertActivityStatus(mst.ProjectNo, "", formName, deptName, enteredDate, enteredDate, "Complete", enteredBy, mst.ProductBriefID);
                        return true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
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
                        db.ProductBriefs.Attach(mst);

                        var entry = db.Entry(mst);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ProposedBrandName).IsModified = true;
                        entry.Property(e => e.DosageFormCode).IsModified = true;
                        entry.Property(e => e.ShapeSize).IsModified = true;
                        entry.Property(e => e.ColorProdDescription).IsModified = true;
                        entry.Property(e => e.Flavour).IsModified = true;

                        entry.Property(e => e.OtherProdDescription).IsModified = true;
                        entry.Property(e => e.FormPrimaryPkg).IsModified = true;
                        entry.Property(e => e.Material).IsModified = true;
                        entry.Property(e => e.Type).IsModified = true;

                        entry.Property(e => e.SizeVolumn).IsModified = true;
                        entry.Property(e => e.Caps).IsModified = true;
                        entry.Property(e => e.ColorContainer).IsModified = true;
                        entry.Property(e => e.Printing).IsModified = true;
                        entry.Property(e => e.AdditionalItem).IsModified = true;
                        entry.Property(e => e.OtherContainer).IsModified = true;

                        entry.Property(e => e.Lebel).IsModified = true;
                        entry.Property(e => e.OtherPriPackaging).IsModified = true;
                        entry.Property(e => e.InnerCarton).IsModified = true;
                        entry.Property(e => e.InsertDS).IsModified = true;
                        entry.Property(e => e.Leaflet).IsModified = true;
                        entry.Property(e => e.OuterCarton).IsModified = true;
                        entry.Property(e => e.OtherSecPackaging).IsModified = true;

                        db.SaveChanges();

                        MaxID = mst.ProductBriefID.ToString();
                        MaxCode = mst.ProductBriefID.ToString();

                        _adt.InsertAudit("frmProductBrief", "ProductBrief", IUMode, mst.ProjectNo, mst.ProductBriefID);
                        return true;
                    }
                    catch (Exception ex)
                    {
                        if (ex.InnerException.InnerException.Message.Contains("UNIQUE"))
                        {
                            IUMode = "Unique";
                            return true;
                        }
                    }
                }
            }
            return false;
        }
    }
}