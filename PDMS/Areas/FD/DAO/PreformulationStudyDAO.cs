using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PreformulationStudyDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from b in db.VW_ProductInfo
                            join c in db.EmpProjectMappings on b.ProjectNo equals c.ProjectNo
                            where !(from x in db.FDPreformulationStudies select x.ProjectNo).Contains(b.ProjectNo)
                            && (from a in db.TSDSampleSendInfoes select a.ProjectNo).Contains(b.ProjectNo)
                            && c.EmployeeID == empId
                            select new
                            {
                                b.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InserData(FDPreformulationStudy data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            string status = "";
            string empID = HttpContext.Current.Session["empID"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.StudyBy = empID;
                        obj.FDPreformulationStudies.Add(data);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = data.PreFormulationID.ToString();

                        _adt.InsertAudit("frmPreformulationStudy", "FDPreformulationStudy", IUMode, data.ProjectNo, data.PreFormulationID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;

                        if (data.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, enteredBy, data.PreFormulationID);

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

        public bool UpdateData(FDPreformulationStudy data, string formName, string deptName)
        {
            string status = "";
            string empID = HttpContext.Current.Session["empID"].ToString();
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        data.StudyBy = empID;
                        db.FDPreformulationStudies.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = data.PreFormulationID.ToString();
                        _adt.InsertAudit("frmPreformulationStudy", "FDPreformulationStudy", IUMode, data.ProjectNo, data.PreFormulationID);

                        var enteredBy = empID;
                        DateTime enteredate = DateTime.Now;

                        if (data.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, enteredBy, data.PreFormulationID);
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
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from a in db.FDPreformulationStudies
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.StartDate,
                                a.EndDate,
                                a.Status,
                                a.Remarks,
                                a.StudyBy,
                                a.PreFormulationID
                            }).ToList().Distinct().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}