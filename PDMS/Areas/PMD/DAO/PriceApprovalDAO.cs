using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class PriceApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();       
        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.ApproveAnnexures
                                      join pm in db.VW_ProductInfo on pa.ProjectNo equals pm.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from c in db.PMDPriceApprovals select c.ProjectNo).Contains(pa.ProjectNo)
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
                                      }).ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertPriceApproval(PMDPriceApproval pMDPriceApproval, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (pMDPriceApproval != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.PMDPriceApprovals.Add(pMDPriceApproval);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = pMDPriceApproval.PriceApprovalID.ToString();

                        _adt.InsertAudit("frmPriceApproval", "PMDPriceApproval", IUMode, pMDPriceApproval.ProjectNo, pMDPriceApproval.PriceApprovalID);

                        if (pMDPriceApproval.Status == null)
                        {
                            if (pMDPriceApproval.ProposedToRA == null)
                            {
                                _status = pMDPriceApproval.Status;
                            }
                            else
                            {
                                _status = "Approval Process ongoing";
                            }
                        }
                        else
                        {
                            _status = pMDPriceApproval.Status;
                        }

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDPriceApproval.ProjectNo, "", formName, deptName, pMDPriceApproval.ProposedToRA, pMDPriceApproval.ApprovalDate, _status, enteredBy, pMDPriceApproval.PriceApprovalID);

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

        public bool UpdatePriceApproval(PMDPriceApproval pMDPriceApproval, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            if (pMDPriceApproval != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PMDPriceApprovals.Attach(pMDPriceApproval);
                        var entry = db.Entry(pMDPriceApproval);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;
                        entry.Property(e => e.ProposedToRA).IsModified = false;
                        entry.Property(e => e.SubmissionDate).IsModified = true;
                        entry.Property(e => e.ApprovalDate).IsModified = true;
                        entry.Property(e => e.ExpiryDate).IsModified = true;
                        entry.Property(e => e.ApprovedPrice).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = pMDPriceApproval.PriceApprovalID.ToString();

                        _adt.InsertAudit("frmPriceApproval", "PMDPriceApproval", IUMode, pMDPriceApproval.ProjectNo, pMDPriceApproval.PriceApprovalID);

                        if (pMDPriceApproval.Status == null)
                        {
                            if (pMDPriceApproval.ProposedToRA == null)
                            {
                                _status = pMDPriceApproval.Status;
                            }
                            else
                            {
                                _status = "Approval Process ongoing";
                            }
                        }
                        else
                        {
                            _status = pMDPriceApproval.Status;
                        }

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDPriceApproval.ProjectNo, "", formName, deptName, pMDPriceApproval.ProposedToRA, pMDPriceApproval.ApprovalDate, _status, enteredBy, pMDPriceApproval.PriceApprovalID);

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

        public object GetPriceApprovalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var priceApprovalList = (from a in db.PMDPriceApprovals
                                         join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                         join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                         where r.EmployeeID == empId
                                         orderby a.ProjectNo descending
                                         select new
                                         {
                                             a.PriceApprovalID,
                                             a.ProjectNo,
                                             b.GenericStrength,
                                             b.DosageName,
                                             b.TherapeuticName,
                                             a.ProposedToRA,
                                             a.SubmissionDate,
                                             a.ApprovalDate,
                                             a.ApprovedPrice,
                                             a.ExpiryDate,
                                             a.Status,
                                             a.Remarks
                                         }).ToList();
                return priceApprovalList;
            }
        }

        public object GetPriceApprovalReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var priceApprovalList = (from a in db.PMDPriceApprovals
                                         join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                         join u in db.ProjectApprovalMsts on b.ProjectNo equals u.ProjectNo
                                         join cmp in db.CompanyInfoes on u.CompanyCode equals cmp.CompanyCode
                                         join unt in db.CompUnitInfoes on u.CompUnitCode equals unt.CompUnitCode
                                         join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                         where r.EmployeeID == empId
                                         orderby a.ProjectNo descending
                                         select new
                                         {
                                             a.PriceApprovalID,
                                             a.ProjectNo,
                                             b.GenericStrength,
                                             b.DosageName,
                                             cmp.CompanyName,
                                             unt.CompUnitName,
                                             b.TherapeuticName,
                                             a.ProposedToRA,
                                             b.Department,
                                             a.SubmissionDate,
                                             a.ApprovalDate,
                                             a.ApprovedPrice,
                                             a.ExpiryDate,
                                             a.Status,
                                             a.Remarks
                                         }).ToList().OrderByDescending(x => x.ProjectNo);
                return priceApprovalList;
            }
        }
    }
}