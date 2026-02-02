using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_FP.DAO
{
    public class MethodTransferDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.AdlFpFinalStpSpecPrepares select c.ProjectNo).Contains(pa.ProjectNo)
                                      && !(from a in db.AdlFpMethodTransfers select a.ProjectNo).Contains(pa.ProjectNo)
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
                                      }).ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertMethodTransfer(AdlFpMethodTransfer adlFpMethodTransfer, string formName, string deptName)
        {
            IUMode = "I";
            MaxCode = "";

            if (adlFpMethodTransfer != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlFpMethodTransfer.TransferBy = empId;
                        obj.AdlFpMethodTransfers.Add(adlFpMethodTransfer);
                        obj.SaveChanges();

                        MaxID = adlFpMethodTransfer.MethodTransferID.ToString();

                        _adt.InsertAudit("frmMethodTransfer", "AdlFpMethodTransfer", IUMode, adlFpMethodTransfer.ProjectNo, adlFpMethodTransfer.MethodTransferID);

                        if (adlFpMethodTransfer.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }
                        var enteredBy = empId;

                        _adt.InsertActivityStatus(adlFpMethodTransfer.ProjectNo, "", formName, deptName, adlFpMethodTransfer.StartDate, adlFpMethodTransfer.EndDate, _status, enteredBy, adlFpMethodTransfer.MethodTransferID);

                        return true;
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
            return false;
        }

        public bool UpdateMethodTransfer(AdlFpMethodTransfer adlFpMethodTransfer, string formName, string deptName)
        {
            IUMode = "U";
            if (adlFpMethodTransfer != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlFpMethodTransfers.Attach(adlFpMethodTransfer);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlFpMethodTransfer.TransferBy = empId;
                        var entry = db.Entry(adlFpMethodTransfer);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.TransferDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = adlFpMethodTransfer.MethodTransferID.ToString();

                        _adt.InsertAudit("frmMethodTransfer", "AdlFpMethodTransfer", IUMode, adlFpMethodTransfer.ProjectNo, adlFpMethodTransfer.MethodTransferID);
                        if (adlFpMethodTransfer.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }
                        var enteredBy = empId;

                        _adt.InsertActivityStatus(adlFpMethodTransfer.ProjectNo, "", formName, deptName, adlFpMethodTransfer.StartDate, adlFpMethodTransfer.EndDate, _status, enteredBy, adlFpMethodTransfer.MethodTransferID);

                        return true;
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
            return false;
        }

        public object GetMethodTransferList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var methodTransferList = (from a in db.AdlFpMethodTransfers
                                          join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                          join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                          where r.EmployeeID == empId
                                          orderby a.ProjectNo descending
                                          select new
                                          {
                                              a.MethodTransferID,
                                              a.ProjectNo,
                                              b.GenericStrength,
                                              b.DosageForm,
                                              b.DosageName,
                                              b.Department,
                                              b.TherapeuticName,
                                              a.StartDate,
                                              a.TransferDate,
                                              a.EndDate,
                                              a.Remarks
                                          }).ToList().OrderByDescending(x => x.ProjectNo);
                return methodTransferList;
            }
        }
    }
}