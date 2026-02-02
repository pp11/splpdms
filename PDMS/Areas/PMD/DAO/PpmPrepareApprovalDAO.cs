using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class PpmPrepareApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pm in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pm.ProjectNo equals r.ProjectNo
                                      where (from c in db.AdlStabilityStudyMsts select c.ProjectNo).Contains(pm.ProjectNo)
                                      && !(from c in db.PMDPpmPrepareAndApprovals select c.ProjectNo).Contains(pm.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pm.ProjectNo descending
                                      select new
                                      {
                                          pm.ProjectNo,
                                          ApprovedDate = pm.ApprovalDate,
                                          pm.GenericStrength,
                                          pm.DosageForm,
                                          pm.DosageName,
                                          pm.TherapeuticName
                                      }
                    ).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertPpmPrepareApproval(PMDPpmPrepareAndApproval pMDPpmPrepareApproval, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (pMDPpmPrepareApproval != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        obj.PMDPpmPrepareAndApprovals.Add(pMDPpmPrepareApproval);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = pMDPpmPrepareApproval.PpmPrepareID.ToString();

                        _adt.InsertAudit("frmPpmPrepareApproval", "PpmPrepareApprovalDetails", IUMode, pMDPpmPrepareApproval.ProjectNo, pMDPpmPrepareApproval.PpmPrepareID);

                        if (pMDPpmPrepareApproval.ApprovalDate == null && pMDPpmPrepareApproval.DGDAApprovalDate == null)
                        {
                            _status = "PPM is not approved";
                        }
                        else if (pMDPpmPrepareApproval.ApprovalDate == null && pMDPpmPrepareApproval.DGDAApprovalDate != null)
                        {
                            _status = "Approvad from DGDA";
                        }
                        else if (pMDPpmPrepareApproval.ApprovalDate != null && pMDPpmPrepareApproval.DGDAApprovalDate == null)
                        {
                            _status = "Ineternal Approval done";
                        }
                        else if (pMDPpmPrepareApproval.ApprovalDate != null && pMDPpmPrepareApproval.DGDAApprovalDate != null)
                        {
                            _status = "PPM is approved";
                        }

                        var enteredBy = empId;
                        _adt.InsertActivityStatus(pMDPpmPrepareApproval.ProjectNo, "", formName, deptName, pMDPpmPrepareApproval.StartDate, pMDPpmPrepareApproval.EndDate, _status, enteredBy, pMDPpmPrepareApproval.PpmPrepareID);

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

        public bool UpdatePpmPrepareApproval(PMDPpmPrepareAndApproval pMDPpmPrepareApproval, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            bool isTrue = false;
            IUMode = "U";
            if (pMDPpmPrepareApproval != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PMDPpmPrepareAndApprovals.Attach(pMDPpmPrepareApproval);
                        var entry = db.Entry(pMDPpmPrepareApproval);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.PreparationDetails).IsModified = true;
                        entry.Property(e => e.DGDAApprovalDate).IsModified = true;
                        entry.Property(e => e.DGDAComments).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.ApprovalDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        db.SaveChanges();
                        isTrue = true;
                        MaxID = pMDPpmPrepareApproval.PpmPrepareID.ToString();

                        _adt.InsertAudit("frmPpmPrepareApproval", "PMDPpmPrepareAndApproval", IUMode, pMDPpmPrepareApproval.ProjectNo, pMDPpmPrepareApproval.PpmPrepareID);

                        if (pMDPpmPrepareApproval.ApprovalDate == null && pMDPpmPrepareApproval.DGDAApprovalDate == null)
                        {
                            _status = "PPM is not approved";
                        }
                        else if (pMDPpmPrepareApproval.ApprovalDate == null && pMDPpmPrepareApproval.DGDAApprovalDate != null)
                        {
                            _status = "Approvad from DGDA";
                        }
                        else if (pMDPpmPrepareApproval.ApprovalDate != null && pMDPpmPrepareApproval.DGDAApprovalDate == null)
                        {
                            _status = "Ineternal Approval done";
                        }
                        else if (pMDPpmPrepareApproval.ApprovalDate != null && pMDPpmPrepareApproval.DGDAApprovalDate != null)
                        {
                            _status = "PPM is approved";
                        }

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDPpmPrepareApproval.ProjectNo, "", formName, deptName, pMDPpmPrepareApproval.StartDate, pMDPpmPrepareApproval.EndDate, _status, enteredBy, pMDPpmPrepareApproval.PpmPrepareID);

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

        public object GetPpmPrepareApprovalList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var ppmPrepareApprovalList = (from a in db.PMDPpmPrepareAndApprovals
                                              join b in db.VW_ProductProposal on a.ProjectNo equals b.ProjectNo
                                              join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                              where r.EmployeeID == empId
                                              orderby a.ProjectNo descending
                                              select new
                                              {
                                                  a.PpmPrepareID,
                                                  a.ProjectNo,
                                                  b.GenericStrength,
                                                  b.DosageName,
                                                  b.TherapeuticName,
                                                  a.StartDate,
                                                  a.EndDate,
                                                  a.PreparationDetails,
                                                  a.DGDAApprovalDate,
                                                  a.DGDAComments,
                                                  a.ApprovalDate,
                                                  a.Remarks
                                              }).ToList().OrderByDescending(x => x.ProjectNo);
                return ppmPrepareApprovalList;
            }
        }
    }
}