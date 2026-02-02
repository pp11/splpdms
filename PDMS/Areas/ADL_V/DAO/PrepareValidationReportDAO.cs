using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_V.DAO
{
    public class PrepareValidationReportDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.AdlValidationPerformValidations
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.AdlValidationPrepareValidationReports select x.ProjectNo).Contains(a.ProjectNo)
                            && c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InsertData(AdlValidationPrepareValidationReport data, string formName, string deptName)
        {
            IUMode = "I";

            string empId = HttpContext.Current.Session["empID"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.PreparedBy = empId;
                        obj.AdlValidationPrepareValidationReports.Add(data);
                        obj.SaveChanges();
                        MaxID = data.PrepareValidationReportID.ToString();
                        _adt.InsertAudit("frmAdlValidationPrepareValidationReport", "AdlValidationPrepareValidationReport", IUMode, data.ProjectNo, data.PrepareValidationReportID);

                        int status1 = (from a in obj.AdlValidationPrepareValidationReports
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ProjectNo).Count();

                        int status2 = (from a in obj.AdlValidationPerformValidations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ProjectNo).Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = " Perform validation : " + status2 + ", Prepare validation report : " + status1;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId, data.PrepareValidationReportID);

                        return true;
                    }
                    catch (Exception ex)
                    {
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

        public bool UpdateData(AdlValidationPrepareValidationReport data, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlValidationPrepareValidationReports.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.ShareDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmAdlValidationPrepareValidationReport", "AdlValidationPrepareValidationReport", IUMode, data.ProjectNo, data.PrepareValidationReportID);

                        int status1 = (from a in db.AdlValidationPrepareValidationReports
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ProjectNo).Count();

                        int status2 = (from a in db.AdlValidationPerformValidations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ProjectNo).Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = " Perform validation : " + status2 + ", Prepare validation report : " + status1;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId.ToString(), data.PrepareValidationReportID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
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

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.AdlValidationPrepareValidationReports
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.StartDate,
                                a.EndDate,
                                a.ShareDate,
                                a.Remarks,
                                a.PreparedBy,
                                a.PrepareValidationReportID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}