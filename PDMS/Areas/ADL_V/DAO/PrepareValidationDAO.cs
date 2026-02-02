using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_V.DAO
{
    public class PrepareValidationDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.AdlValidationInitiateNumbers
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.AdlValidationPrepareValidations select x.ProjectNo).Contains(a.ProjectNo)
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

        public bool InsertData(AdlValidationPrepareValidation data, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            IUMode = "I";

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.PreparedBy = empId.ToString();
                        obj.AdlValidationPrepareValidations.Add(data);
                        obj.SaveChanges();
                        MaxID = data.PrepareValidationID.ToString();
                        _adt.InsertAudit("frmPrepareValidation", "AdlValidationPrepareValidation", IUMode, data.ProjectNo, data.PrepareValidationID);

                        int status1 = (from a in obj.AdlValidationPrepareValidations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ProjectNo).Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = " Prepare validation : " + status1;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId.ToString(), data.PrepareValidationID);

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

        public bool UpdateData(AdlValidationPrepareValidation data, string formName, string deptName)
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
                        db.AdlValidationPrepareValidations.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmPrepareValidation", "AdlValidationPrepareValidation", IUMode, data.ProjectNo, data.PrepareValidationID);

                        int status1 = (from a in db.AdlValidationPrepareValidations
                                       where a.ProjectNo == data.ProjectNo
                                       select a.ProjectNo).Count();

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = " Prepare validation : " + status1;
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empId.ToString(), data.PrepareValidationID);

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

                var list = (from a in db.AdlValidationPrepareValidations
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
                                a.Remarks,
                                a.PreparedBy,
                                a.PrepareValidationID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}