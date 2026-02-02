using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_FP.DAO
{
    public class MethodDevelopmentDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status = "";

        public bool InsertMethodDevelop(AdlFpMethodDevelopment adlFpMethodDevelopment, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (adlFpMethodDevelopment != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlFpMethodDevelopment.MethodDevelopBy = empId;
                        obj.AdlFpMethodDevelopments.Add(adlFpMethodDevelopment);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = adlFpMethodDevelopment.AnalyticalMethodID.ToString();

                        _adt.InsertAudit("frmMethodDevelopment", "AdlFpMethodDevelopment", IUMode, adlFpMethodDevelopment.ProjectNo, adlFpMethodDevelopment.AnalyticalMethodID);

                        if (adlFpMethodDevelopment.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }
                        var enteredBy = empId;

                        _adt.InsertActivityStatus(adlFpMethodDevelopment.ProjectNo, "", formName, deptName, adlFpMethodDevelopment.StartDate, adlFpMethodDevelopment.EndDate, _status, enteredBy, adlFpMethodDevelopment.AnalyticalMethodID);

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

        public bool UpdateMethodDevelop(AdlFpMethodDevelopment adlFpMethodDevelopment, string formName, string deptName)
        {
            IUMode = "U";
            if (adlFpMethodDevelopment != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlFpMethodDevelopments.Attach(adlFpMethodDevelopment);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        adlFpMethodDevelopment.MethodDevelopBy = empId;
                        var entry = db.Entry(adlFpMethodDevelopment);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();

                        MaxID = adlFpMethodDevelopment.AnalyticalMethodID.ToString();

                        _adt.InsertAudit("frmMethodDevelopment", "AdlFpMethodDevelopment", IUMode, adlFpMethodDevelopment.ProjectNo, adlFpMethodDevelopment.AnalyticalMethodID);

                        if (adlFpMethodDevelopment.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }
                        var enteredBy = empId;

                        _adt.InsertActivityStatus(adlFpMethodDevelopment.ProjectNo, "", formName, deptName, adlFpMethodDevelopment.StartDate, adlFpMethodDevelopment.EndDate, _status, enteredBy, adlFpMethodDevelopment.AnalyticalMethodID);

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

        public object GetProjectList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var allProjectList = (from pa in db.AdlFpGapAnalysis
                                      join pm in db.VW_ProductInfo on pa.ProjectNo equals pm.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where r.EmployeeID == empId
                                      && !(from x in db.AdlFpMethodDevelopments select x.ProjectNo).Contains(pa.ProjectNo)
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pm.ApprovalDate,
                                          pm.GenericStrength,
                                          pm.DosageForm,
                                          pm.DosageName,
                                          pm.Department,
                                          pm.TherapeuticName
                                      }).ToList().Distinct().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public object GetMethodDevelopmentList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var methodDevelopmentList = (from a in db.AdlFpMethodDevelopments
                                             join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                             join c in db.EmpProjectMappings on b.ProjectNo equals c.ProjectNo
                                             where c.EmployeeID == empId
                                             orderby a.ProjectNo descending
                                             select new
                                             {
                                                 a.AnalyticalMethodID,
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

                return methodDevelopmentList;
            }
        }
    }
}