using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class SendValidationTestRequestDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from a in db.FDStabilityResultShares select a.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName,
                                          pa.Department
                                      }
                    ).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertSendValidationTestRequest(FDSendValidationRequest fDSendValidationRequest, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (fDSendValidationRequest != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        int no = (from a in obj.FDSendValidationRequests
                                  where a.ProjectNo == fDSendValidationRequest.ProjectNo
                                  select a.ValidationReqNo).Count();

                        int validationNo = (no + 1);

                        fDSendValidationRequest.ValidationReqNo = validationNo;
                        fDSendValidationRequest.RequestBy = empId.ToString();
                        obj.FDSendValidationRequests.Add(fDSendValidationRequest);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = fDSendValidationRequest.ValidationReqID.ToString();
                        MaxCode = fDSendValidationRequest.ValidationReqNo.ToString();

                        _adt.InsertAudit("frmSendValidationTestRequest", "FDSendValidationRequest", IUMode, fDSendValidationRequest.ProjectNo, fDSendValidationRequest.ValidationReqID);

                        var enteredBy = empId.ToString();

                        var minDate = obj.FDSendValidationRequests.Where(x => x.ProjectNo == fDSendValidationRequest.ProjectNo).Min(s => s.ValidateReqDate);
                        var maxDate = obj.FDSendValidationRequests.Where(x => x.ProjectNo == fDSendValidationRequest.ProjectNo).Max(s => s.ValidateReqDate);

                        var validationTestReqCount = (from a in obj.FDSendValidationRequests
                                                      where a.ProjectNo == fDSendValidationRequest.ProjectNo
                                                      select a.ValidationReqNo).Count();
                        var status = "No of Validation Test Request Send : " + validationTestReqCount;

                        _adt.InsertActivityStatus(fDSendValidationRequest.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, fDSendValidationRequest.ValidationReqID);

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

        public bool UpdateSendValidationTestRequest(FDSendValidationRequest fDSendValidationRequest, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            bool isTrue = false;
            IUMode = "U";
            if (fDSendValidationRequest != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDSendValidationRequests.Attach(fDSendValidationRequest);
                        fDSendValidationRequest.RequestBy = empId.ToString();
                        var entry = db.Entry(fDSendValidationRequest);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.ValidateReqDate).IsModified = true;
                        entry.Property(e => e.ValidationReqNo).IsModified = false;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDSendValidationRequest.ValidationReqID.ToString();

                        _adt.InsertAudit("frmSendValidationTestRequest", "FDSendValidationRequest", IUMode, fDSendValidationRequest.ProjectNo, fDSendValidationRequest.ValidationReqID);

                        var enteredBy = empId.ToString();

                        var minDate = db.FDSendValidationRequests.Where(x => x.ProjectNo == fDSendValidationRequest.ProjectNo).Min(s => s.ValidateReqDate);
                        var maxDate = db.FDSendValidationRequests.Where(x => x.ProjectNo == fDSendValidationRequest.ProjectNo).Max(s => s.ValidateReqDate);

                        var validationTestReqCount = (from a in db.FDSendValidationRequests
                                                      where a.ProjectNo == fDSendValidationRequest.ProjectNo
                                                      select a.ValidationReqNo).Count();
                        var status = "No of Validation Test Request Send : " + validationTestReqCount;

                        _adt.InsertActivityStatus(fDSendValidationRequest.ProjectNo, "", formName, deptName, minDate, maxDate, status, enteredBy, fDSendValidationRequest.ValidationReqID);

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

        public object GetSendValidationTestRequestList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var sendValidationTestRequestList = (from a in db.FDSendValidationRequests
                                                     join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                                     join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                                     where r.EmployeeID == empId
                                                     orderby a.ProjectNo descending
                                                     select new
                                                     {
                                                         a.ValidationReqID,
                                                         a.ProjectNo,
                                                         b.GenericStrength,
                                                         b.DosageForm,
                                                         b.DosageName,
                                                         b.Department,
                                                         b.TherapeuticName,
                                                         a.ValidationReqNo,
                                                         a.ValidateReqDate,
                                                         a.Remarks
                                                     }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return sendValidationTestRequestList;
            }
        }
    }
}