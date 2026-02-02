using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class RecipeShareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.FDSampleSurveys select c.ProjectNo).Contains(pa.ProjectNo)
                                      && !(from a in db.FDRecipeShares select a.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.Department,
                                          pa.TherapeuticName
                                      }
                    ).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertRecipeShare(FDRecipeShare fDRecipeShare, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (fDRecipeShare != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        fDRecipeShare.PreparedBy = empId.ToString();
                        obj.FDRecipeShares.Add(fDRecipeShare);
                        obj.SaveChanges();
                        MaxID = fDRecipeShare.FDRecipeID.ToString();
                        isTrue = true;

                        MaxID = fDRecipeShare.FDRecipeID.ToString();

                        //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmRecipeShare", "FDRecipeShare", IUMode, fDRecipeShare.ProjectNo, fDRecipeShare.FDRecipeID);

                        //int Status2 = (from a in obj.FDSendValidationRequests
                        //               where a.ProjectNo == adlValidationDocCollect.ProjectNo
                        //               select a.ValidationReqNo).Distinct().Count();

                        //int Status1 = (from a in obj.AdlValidationDocCollects
                        //               where a.ProjectNo == adlValidationDocCollect.ProjectNo
                        //               select a.TestReqNo).Distinct().Count();

                        var minDate = obj.FDRecipeShares.Where(x => x.ProjectNo == fDRecipeShare.ProjectNo).Min(s => s.StartDate);
                        var maxDate = obj.FDRecipeShares.Where(x => x.ProjectNo == fDRecipeShare.ProjectNo).Max(s => s.EndDate);

                        string status;

                        if (fDRecipeShare.EndDate != null && fDRecipeShare.PMDShareDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(fDRecipeShare.ProjectNo, "", formName, deptName, minDate, maxDate, status, empId.ToString(), fDRecipeShare.FDRecipeID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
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

        public bool UpdateRecipeShare(FDRecipeShare fDRecipeShare, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (fDRecipeShare != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDRecipeShares.Attach(fDRecipeShare);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDRecipeShare.PreparedBy = empId;
                        var entry = db.Entry(fDRecipeShare);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.PMDShareDate).IsModified = true;
                        entry.Property(e => e.PMDDate).IsModified = true;
                        entry.Property(e => e.TSDDate).IsModified = true;
                        entry.Property(e => e.ARDDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDRecipeShare.FDRecipeID.ToString();

                        _adt.InsertAudit("frmRecipeShare", "FDRecipeShare", IUMode, fDRecipeShare.ProjectNo, fDRecipeShare.FDRecipeID);

                        var minDate = db.FDRecipeShares.Where(x => x.ProjectNo == fDRecipeShare.ProjectNo).Min(s => s.StartDate);
                        var maxDate = db.FDRecipeShares.Where(x => x.ProjectNo == fDRecipeShare.ProjectNo).Max(s => s.EndDate);

                        var status = "";

                        if (fDRecipeShare.EndDate != null && fDRecipeShare.PMDShareDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(fDRecipeShare.ProjectNo, "", formName, deptName, minDate, maxDate, status, empId, fDRecipeShare.FDRecipeID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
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

        public object GetRecipeShareList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var recipeShareList = (from a in db.FDRecipeShares
                                       join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                       join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                       where r.EmployeeID == empId
                                       orderby a.ProjectNo descending
                                       select new
                                       {
                                           a.FDRecipeID,
                                           a.ProjectNo,
                                           b.GenericStrength,
                                           b.DosageForm,
                                           b.DosageName,
                                           b.TherapeuticName,
                                           b.Department,
                                           a.StartDate,
                                           a.EndDate,
                                           a.PMDShareDate,
                                           a.PMDDate,
                                           a.TSDDate,
                                           a.ARDDate,
                                           a.Remarks
                                       }).ToList();
                return recipeShareList;
            }
        }

        public object GetProjectListForRecipeRpt()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var recipeShareList = (from a in db.FDRecipeShares
                                       join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                       join u in db.ProjectApprovalMsts on b.ProjectNo equals u.ProjectNo
                                       join cmp in db.CompanyInfoes on u.CompanyCode equals cmp.CompanyCode
                                       join unt in db.CompUnitInfoes on u.CompUnitCode equals unt.CompUnitCode
                                       join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                       where r.EmployeeID == empId
                                       orderby a.ProjectNo descending
                                       select new
                                       {
                                           a.FDRecipeID,
                                           a.ProjectNo,
                                           b.GenericStrength,
                                           b.DosageForm,
                                           b.Department,
                                           cmp.CompanyCode,
                                           cmp.CompanyName,
                                           unt.CompUnitCode,
                                           unt.CompUnitName,
                                           b.DosageName,
                                           b.TherapeuticName,
                                           a.StartDate,
                                           a.EndDate,
                                           a.PMDShareDate,
                                           a.Remarks
                                       }).ToList();
                return recipeShareList;
            }
        }

        public object GetRecipeShareReport(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var lst = db.VW_RPT_RecipeApprovalStatus.Where(x => x.ProjectNo == projNo).ToList();
                return lst;
            }
        }
    }
}