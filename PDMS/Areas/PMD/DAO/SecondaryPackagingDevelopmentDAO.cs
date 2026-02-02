using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class SecondaryPackagingDevelopmentDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        private string status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.AdlStabilityStudyMsts
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.SecondaryPackagings select x.ProjectNo).Contains(a.ProjectNo)
                            && c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InserData(SecondaryPackaging data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            string empID = HttpContext.Current.Session["empID"].ToString();
            string depID = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.DepartmentCode = depID;
                        obj.SecondaryPackagings.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.SecondaryPackagingID.ToString();

                        _adt.InsertAudit("frmSecondaryPackagingDevelopment", "SecondaryPackaging", IUMode, data.ProjectNo, data.SecondaryPackagingID);

                        if (data.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empID, data.SecondaryPackagingID);

                        return isTrue;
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
            return isTrue;
        }

        public bool UpdateData(SecondaryPackaging data, string formName, string deptName)
        {
            string empID = HttpContext.Current.Session["empID"].ToString();
            string depID = HttpContext.Current.Session["DepartmentCode"].ToString();
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        data.DepartmentCode = depID;
                        db.SecondaryPackagings.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.PackagingReceiveDate).IsModified = true;
                        entry.Property(e => e.ArtWorkReceiveDate).IsModified = true;
                        entry.Property(e => e.FdArtWorkApprovalDate).IsModified = true;
                        entry.Property(e => e.FdArtWorkComments).IsModified = true;
                        entry.Property(e => e.RaArtWorkApprovalDate).IsModified = true;
                        entry.Property(e => e.RaArtWorkComments).IsModified = true;
                        entry.Property(e => e.ProdArtWorkApprovalDate).IsModified = true;
                        entry.Property(e => e.ProdArtWorkComments).IsModified = true;
                        entry.Property(e => e.FdMachineProofApprovalDate).IsModified = true;
                        entry.Property(e => e.FdMachineProofComments).IsModified = true;
                        entry.Property(e => e.RaMachineProofApprovalDate).IsModified = true;
                        entry.Property(e => e.RaMachineProofComments).IsModified = true;
                        entry.Property(e => e.ProdMachineProofApprovalDate).IsModified = true;
                        entry.Property(e => e.ProdMachineProofComments).IsModified = true;
                        entry.Property(e => e.PmsStartDate).IsModified = true;
                        entry.Property(e => e.PmsEndDate).IsModified = true;
                        entry.Property(e => e.PmsComments).IsModified = true;
                        entry.Property(e => e.FoilInfoShareDate).IsModified = true;
                        entry.Property(e => e.FoilStabilityStartDate).IsModified = true;
                        entry.Property(e => e.FoilStabilityEndDate).IsModified = true;
                        entry.Property(e => e.FoilInfoComments).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmSecondaryPackagingDevelopment", "SecondaryPackaging", IUMode, data.ProjectNo, data.SecondaryPackagingID);

                        //var enteredBy = empID.ToString();
                        //DateTime enteredate = DateTime.Now;

                        if (data.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empID, data.SecondaryPackagingID);

                        return isTrue;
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
            return isTrue;
        }

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                string depID = HttpContext.Current.Session["DepartmentCode"].ToString();

                var list = (from a in db.SecondaryPackagings
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join x in db.SecondaryPackagingCheckDtls on new { a.ProjectNo, a.DepartmentCode } equals new { x.ProjectNo, x.DepartmentCode } into leftOuterJoin1
                            from x in leftOuterJoin1.DefaultIfEmpty()
                            join y in db.SecondaryPackagingApprovalDtls on new { a.ProjectNo, a.DepartmentCode } equals new { y.ProjectNo, y.DepartmentCode } into leftOuterJoin2
                            from y in leftOuterJoin2.DefaultIfEmpty()
                            where e.EmployeeID == empId
                            && a.DepartmentCode == depID

                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                a.StartDate,
                                a.EndDate,
                                a.PackagingReceiveDate,
                                a.ArtWorkReceiveDate,
                                a.FdArtWorkApprovalDate,
                                a.FdArtWorkComments,
                                a.RaArtWorkApprovalDate,
                                a.RaArtWorkComments,
                                a.ProdArtWorkApprovalDate,
                                a.ProdArtWorkComments,
                                a.FdMachineProofApprovalDate,
                                a.FdMachineProofComments,
                                a.RaMachineProofApprovalDate,
                                a.RaMachineProofComments,
                                a.ProdMachineProofApprovalDate,
                                a.ProdMachineProofComments,
                                a.PmsStartDate,
                                a.PmsEndDate,
                                a.PmsComments,
                                a.FoilStabilityStartDate,
                                a.FoilStabilityEndDate,
                                a.FoilInfoShareDate,
                                a.FoilInfoComments,
                                a.Remarks,
                                a.SecondaryPackagingID,
                                a.DepartmentCode,
                                x.CheckStatus,
                                y.ApprovalStatus
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }
    }
}