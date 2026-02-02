using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class RecipeApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.FDRecipeShares
                                      join pm in db.VW_ProductInfo on pa.ProjectNo equals pm.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from c in db.PMDRecipeApprovals select c.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          ApprovedDate = pm.ApprovalDate,
                                          pm.GenericStrength,
                                          pm.DosageForm,
                                          pm.DosageName,
                                          pm.TherapeuticName
                                      }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertRecipeApproval(PMDRecipeApproval pMDRecipeApproval, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (pMDRecipeApproval != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.PMDRecipeApprovals.Add(pMDRecipeApproval);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = pMDRecipeApproval.RecipeApprovalID.ToString();

                        _adt.InsertAudit("frmRecipeApproval", "RecipeApprovalDetails", IUMode, pMDRecipeApproval.ProjectNo, pMDRecipeApproval.RecipeApprovalID);

                        if (pMDRecipeApproval.Status == null)
                        {
                            if (pMDRecipeApproval.ReceiveDate == null)
                            {
                                _status = pMDRecipeApproval.Status;
                            }
                            else
                            {
                                _status = "Approval Process ongoing";
                            }
                        }
                        else
                        {
                            _status = pMDRecipeApproval.Status;
                        }

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDRecipeApproval.ProjectNo, "", formName, deptName, pMDRecipeApproval.ReceiveDate, pMDRecipeApproval.ApprovalDate, _status, enteredBy, pMDRecipeApproval.RecipeApprovalID);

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

        public bool UpdateRecipeApproval(PMDRecipeApproval pMDRecipeApproval, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (pMDRecipeApproval != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PMDRecipeApprovals.Attach(pMDRecipeApproval);
                        var entry = db.Entry(pMDRecipeApproval);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.RecipeNo).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;
                        entry.Property(e => e.ReceiveDate).IsModified = false;
                        entry.Property(e => e.ProposedToRA).IsModified = false;
                        entry.Property(e => e.SubmissionDate).IsModified = true;
                        entry.Property(e => e.ApprovalDate).IsModified = true;
                        entry.Property(e => e.ExpiryDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = pMDRecipeApproval.RecipeApprovalID.ToString();

                        _adt.InsertAudit("frmRecipeApproval", "RecipeApprovalDetails", IUMode, pMDRecipeApproval.ProjectNo, pMDRecipeApproval.RecipeApprovalID);

                        if (pMDRecipeApproval.Status == null)
                        {
                            if (pMDRecipeApproval.ReceiveDate == null)
                            {
                                _status = pMDRecipeApproval.Status;
                            }
                            else
                            {
                                _status = "Approval Process ongoing";
                            }
                        }
                        else
                        {
                            _status = pMDRecipeApproval.Status;
                        }
                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDRecipeApproval.ProjectNo, "", formName, deptName, pMDRecipeApproval.ReceiveDate, pMDRecipeApproval.ApprovalDate, _status, enteredBy, pMDRecipeApproval.RecipeApprovalID);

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

        public object GetRecipeApprovalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var recipeApprovalList = (from a in db.PMDRecipeApprovals
                                          join b in db.VW_ProductProposal on a.ProjectNo equals b.ProjectNo
                                          join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                          where r.EmployeeID == empId
                                          orderby a.ProjectNo descending
                                          select new
                                          {
                                              a.RecipeApprovalID,
                                              a.ProjectNo,
                                              a.RecipeNo,
                                              b.GenericStrength,
                                              b.DosageName,
                                              b.TherapeuticName,
                                              a.ProposedToRA,
                                              a.ReceiveDate,
                                              a.SubmissionDate,
                                              a.ApprovalDate,
                                              a.ExpiryDate,
                                              a.Status,
                                              a.Remarks
                                          }).ToList().OrderByDescending(x => x.ProjectNo);
                return recipeApprovalList;
            }
        }
    }
}