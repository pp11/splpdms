using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class SendDocToRAFDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        //private int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from a in db.FDStabilityResultShares select a.ProjectNo).Contains(pa.ProjectNo)
                                      && !(from a in db.FDSendDocToRAFs select a.ProjectNo).Contains(pa.ProjectNo)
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
                                      }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertSendDocToRAF(FDSendDocToRAF fDSendDocToRAF, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (fDSendDocToRAF != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();

                        fDSendDocToRAF.ShareBy = empID;
                        fDSendDocToRAF.ShareDate = DateTime.Now;
                        obj.FDSendDocToRAFs.Add(fDSendDocToRAF);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = fDSendDocToRAF.DocSendID.ToString();

                        _adt.InsertAudit("frmSendDocToRAF", "FDSendDocToRAF", IUMode, fDSendDocToRAF.ProjectNo, fDSendDocToRAF.DocSendID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;

                        string status = "";
                        if (fDSendDocToRAF.ValidateDocShareDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(fDSendDocToRAF.ProjectNo, "", formName, deptName, fDSendDocToRAF.StabilityDateShareDate, fDSendDocToRAF.ValidateDocShareDate, status, enteredBy, fDSendDocToRAF.DocSendID);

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

        public bool UpdateSendDocToRAF(FDSendDocToRAF fDSendDocToRAF, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (fDSendDocToRAF != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDSendDocToRAFs.Attach(fDSendDocToRAF);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDSendDocToRAF.ShareBy = empID;
                        var entry = db.Entry(fDSendDocToRAF);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StabilityDateShareDate).IsModified = true;
                        entry.Property(e => e.StabilityProtocolShareDate).IsModified = true;
                        entry.Property(e => e.ValidateDocShareDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDSendDocToRAF.DocSendID.ToString();

                        _adt.InsertAudit("frmSendDocToRAF", "FDSendDocToRAF", IUMode, fDSendDocToRAF.ProjectNo, fDSendDocToRAF.DocSendID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;

                        string status = "";
                        if (fDSendDocToRAF.ValidateDocShareDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(fDSendDocToRAF.ProjectNo, "", formName, deptName, fDSendDocToRAF.StabilityDateShareDate, fDSendDocToRAF.ValidateDocShareDate, status, enteredBy, fDSendDocToRAF.DocSendID);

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

        public object GetSendDocToRAFList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var sendDocToRafList = (from a in db.FDSendDocToRAFs
                                        join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                        join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                        where r.EmployeeID == empId
                                        orderby a.ProjectNo descending

                                        select new
                                        {
                                            a.DocSendID,
                                            a.ProjectNo,
                                            b.GenericStrength,
                                            b.DosageForm,
                                            b.DosageName,
                                            b.Department,
                                            b.TherapeuticName,
                                            a.StabilityProtocolShareDate,
                                            a.StabilityDateShareDate,
                                            a.ValidateDocShareDate,
                                            a.Remarks
                                        }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return sendDocToRafList;
            }
        }
    }
}