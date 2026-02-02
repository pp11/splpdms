using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class DesignOfExperimentDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        //private int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from p in db.VW_ProductInfo
                                      join pm in db.FDQtpps on p.ProjectNo equals pm.ProjectNo
                                      join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                                      where !(from a in db.FDDesignOfExperiments select a.ProjectNo).Contains(p.ProjectNo)
                                      && r.EmployeeID == empId
                                      select new
                                      {
                                          p.ProjectNo,
                                          p.ApprovalDate,
                                          p.GenericStrength,
                                          p.DosageForm,
                                          p.DosageName,
                                          p.Department,
                                          p.TherapeuticName
                                      }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertDesignOfExperiment(FDDesignOfExperiment fDDesignOfExperiment, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            if (fDDesignOfExperiment != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDDesignOfExperiment.PrepareBy = empId;
                        obj.FDDesignOfExperiments.Add(fDDesignOfExperiment);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = fDDesignOfExperiment.FDDesignOfExperimentID.ToString();

                        _adt.InsertAudit("frmDesignOfExperiment", "FDDesignOfExperiment", IUMode, fDDesignOfExperiment.ProjectNo, fDDesignOfExperiment.FDDesignOfExperimentID);

                        string status;
                        if (fDDesignOfExperiment.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        var enteredBy = empId;
                        _adt.InsertActivityStatus(fDDesignOfExperiment.ProjectNo, "", formName, deptName, fDDesignOfExperiment.StartDate, fDDesignOfExperiment.EndDate, status, enteredBy, fDDesignOfExperiment.FDDesignOfExperimentID);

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

        public bool UpdateDesignOfExperiment(FDDesignOfExperiment fDDesignOfExperiment, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (fDDesignOfExperiment != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDDesignOfExperiments.Attach(fDDesignOfExperiment);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDDesignOfExperiment.PrepareBy = empId;
                        var entry = db.Entry(fDDesignOfExperiment);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDDesignOfExperiment.FDDesignOfExperimentID.ToString();
                        _adt.InsertAudit("frmDesignOfExperiment", "FDDesignOfExperiment", IUMode, fDDesignOfExperiment.ProjectNo, fDDesignOfExperiment.FDDesignOfExperimentID);

                        string status;
                        if (fDDesignOfExperiment.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        var enteredBy = empId;
                        _adt.InsertActivityStatus(fDDesignOfExperiment.ProjectNo, "", formName, deptName, fDDesignOfExperiment.StartDate, fDDesignOfExperiment.EndDate, status, enteredBy, fDDesignOfExperiment.FDDesignOfExperimentID);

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

        public object GetDesignOfExperimentList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var designOfExperimentList = (from a in db.FDDesignOfExperiments
                                              join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                              join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                              where r.EmployeeID == empId
                                              select new
                                              {
                                                  a.FDDesignOfExperimentID,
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
                return designOfExperimentList;
            }
        }
    }
}