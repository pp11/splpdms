using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class DesignStabilityProtocolDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.FDStabilityBatchTrials select c.ProjectNo).Contains(pa.ProjectNo)
                                      && !(from a in db.FDDesignStabilityProtocols select a.ProjectNo).Contains(pa.ProjectNo)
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
                                      }).ToList().Distinct().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertDesignStabilityProtocol(FDDesignStabilityProtocol fDDesignStabilityProtocol, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            if (fDDesignStabilityProtocol != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDDesignStabilityProtocol.PreparedBy = empId;
                        obj.FDDesignStabilityProtocols.Add(fDDesignStabilityProtocol);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = fDDesignStabilityProtocol.StabilityProtocolID.ToString();

                        _adt.InsertAudit("frmDesignStabilityProtocol", "FDDesignStabilityProtocol", IUMode, fDDesignStabilityProtocol.ProjectNo, fDDesignStabilityProtocol.StabilityProtocolID);

                        string status;
                        if (fDDesignStabilityProtocol.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        var enteredBy = empId;
                        _adt.InsertActivityStatus(fDDesignStabilityProtocol.ProjectNo, "", formName, deptName, fDDesignStabilityProtocol.StartDate, fDDesignStabilityProtocol.EndDate, status, enteredBy, fDDesignStabilityProtocol.StabilityProtocolID);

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

        public bool UpdateDesignStabilityProtocol(FDDesignStabilityProtocol fDDesignStabilityProtocol, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            string status = "";
            if (fDDesignStabilityProtocol != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDDesignStabilityProtocols.Attach(fDDesignStabilityProtocol);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDDesignStabilityProtocol.PreparedBy = empId;
                        var entry = db.Entry(fDDesignStabilityProtocol);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDDesignStabilityProtocol.StabilityProtocolID.ToString();

                        _adt.InsertAudit("frmDesignStabilityProtocol", "FDDesignStabilityProtocol", IUMode, fDDesignStabilityProtocol.ProjectNo, fDDesignStabilityProtocol.StabilityProtocolID);

                        if (fDDesignStabilityProtocol.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        var enteredBy = empId;
                        _adt.InsertActivityStatus(fDDesignStabilityProtocol.ProjectNo, "", formName, deptName, fDDesignStabilityProtocol.StartDate, fDDesignStabilityProtocol.EndDate, status, enteredBy, fDDesignStabilityProtocol.StabilityProtocolID);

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

        public object GetDesignStabilityProtocolList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var designStabilityProtocolList = (from a in db.FDDesignStabilityProtocols
                                                   join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                                   join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                                   where r.EmployeeID == empId
                                                   orderby a.ProjectNo descending
                                                   select new
                                                   {
                                                       a.StabilityProtocolID,
                                                       a.ProjectNo,
                                                       b.GenericStrength,
                                                       b.DosageForm,
                                                       b.DosageName,
                                                       b.Department,
                                                       b.TherapeuticName,
                                                       a.StartDate,
                                                       a.EndDate,
                                                       a.Remarks
                                                   }).ToList().OrderByDescending(x => x.ProjectNo);
                return designStabilityProtocolList;
            }
        }
    }
}