using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class DtlSampleApprovalDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.RAFSendDtlSampleToPMDs
                                      join pm in db.VW_ProductInfo on pa.ProjectNo equals pm.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from c in db.PMDDtlSampleApprovals select c.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          ApprovedDate = pm.ApprovalDate,
                                          pm.GenericStrength,
                                          pm.DosageForm,
                                          pm.DosageName,
                                          pm.TherapeuticName,
                                          pa.SendDate
                                      }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return allProjectList;
            }
        }

        public bool InsertDtlSampleApproval(PMDDtlSampleApproval pMDDtlSampleApproval, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (pMDDtlSampleApproval != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        obj.PMDDtlSampleApprovals.Add(pMDDtlSampleApproval);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = pMDDtlSampleApproval.DtlSampleApprovalID.ToString();

                        _adt.InsertAudit("frmDtlSampleApproval", "DtlSampleApprovalDetails", IUMode, pMDDtlSampleApproval.ProjectNo, pMDDtlSampleApproval.DtlSampleApprovalID);

                        if (pMDDtlSampleApproval.Status == null)
                        {
                            if (pMDDtlSampleApproval.ReceiveDate == null)
                            {
                                _status = pMDDtlSampleApproval.Status;
                            }
                            else
                            {
                                _status = "Approval Process ongoing";
                            }
                        }
                        else
                        {
                            _status = pMDDtlSampleApproval.Status;
                        }
                        _adt.InsertActivityStatus(pMDDtlSampleApproval.ProjectNo, "", formName, deptName, pMDDtlSampleApproval.ReceiveDate, pMDDtlSampleApproval.ApprovalDate, _status, empId, pMDDtlSampleApproval.DtlSampleApprovalID);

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

        public bool UpdateDtlSampleApproval(PMDDtlSampleApproval pMDDtlSampleApproval, string formName, string deptName)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();
            bool isTrue = false;
            IUMode = "U";
            if (pMDDtlSampleApproval != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PMDDtlSampleApprovals.Attach(pMDDtlSampleApproval);
                        var entry = db.Entry(pMDDtlSampleApproval);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;
                        entry.Property(e => e.ReceiveDate).IsModified = false;
                        entry.Property(e => e.ProposedToRA).IsModified = false;
                        entry.Property(e => e.SubmissionDate).IsModified = true;
                        entry.Property(e => e.ApprovalDate).IsModified = true;
                        entry.Property(e => e.ExpiryDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = pMDDtlSampleApproval.DtlSampleApprovalID.ToString();

                        _adt.InsertAudit("frmDtlSampleApproval", "DtlSampleApprovalDetails", IUMode, pMDDtlSampleApproval.ProjectNo, pMDDtlSampleApproval.DtlSampleApprovalID);

                        if (pMDDtlSampleApproval.Status == null)
                        {
                            if (pMDDtlSampleApproval.ReceiveDate == null)
                            {
                                _status = pMDDtlSampleApproval.Status;
                            }
                            else
                            {
                                _status = "Approval Process ongoing";
                            }
                        }
                        else
                        {
                            _status = pMDDtlSampleApproval.Status;
                        }
                        _adt.InsertActivityStatus(pMDDtlSampleApproval.ProjectNo, "", formName, deptName, pMDDtlSampleApproval.ReceiveDate, pMDDtlSampleApproval.ApprovalDate, _status, empId, pMDDtlSampleApproval.DtlSampleApprovalID);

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

        public object GetDtlSampleApprovalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var dtlSampleApprovalList = (from a in db.PMDDtlSampleApprovals
                                             join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                             join c in db.RAFSendDtlSampleToPMDs on a.ProjectNo equals c.ProjectNo
                                             join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                             where r.EmployeeID == empId
                                             orderby a.ProjectNo descending
                                             select new
                                             {
                                                 a.DtlSampleApprovalID,
                                                 a.ProjectNo,
                                                 b.GenericStrength,
                                                 b.DosageName,
                                                 b.TherapeuticName,
                                                 a.ProposedToRA,
                                                 c.SendDate,
                                                 a.ReceiveDate,
                                                 a.SubmissionDate,
                                                 a.ApprovalDate,
                                                 a.ExpiryDate,
                                                 a.Status,
                                                 a.Remarks
                                             }).ToList().OrderByDescending(x => x.ProjectNo);
                return dtlSampleApprovalList;
            }
        }
    }
}