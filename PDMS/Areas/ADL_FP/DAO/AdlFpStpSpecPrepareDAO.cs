using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_FP.DAO
{
    public class AdlFpStpSpecPrepareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.AdlFpMethodDevelopments
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.TherapeuticName,
                                b.Department
                            }).ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InsertData(AdlFpStpSpecPrepare data, string formName, string deptName)
        {
            IUMode = "I";

            string empID = HttpContext.Current.Session["empID"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.MethodDevelopBy = empID;
                        obj.AdlFpStpSpecPrepares.Add(data);
                        obj.SaveChanges();
                        MaxID = data.StpSpecID.ToString();

                        _adt.InsertAudit("frmAdlFpStpSpecPrepare", "AdlFpStpSpecPrepare", IUMode, data.ProjectNo, data.StpSpecID);

                        var minDate = obj.AdlFpStpSpecPrepares.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.AdlFpStpSpecPrepares
                                            where a.ProjectNo == data.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.AdlFpStpSpecPrepares.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;

                        var specCount = (from a in obj.AdlFpStpSpecPrepares
                                         where a.ProjectNo == data.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var stpCount = (from a in obj.AdlFpStpSpecPrepares
                                        where a.ProjectNo == data.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        if (specCount > 0 && stpCount > 0)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Inomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, mDate, _status, enteredBy, data.StpSpecID);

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

        public bool UpdateData(AdlFpStpSpecPrepare data, string formName, string deptName)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlFpStpSpecPrepares.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.MethodType).IsModified = true;
                        MaxID = data.StpSpecID.ToString();
                        db.SaveChanges();

                        _adt.InsertAudit("frmAdlFpStpSpecPrepare", "AdlFpStpSpecPrepare", IUMode, "", data.StpSpecID);

                        var minDate = db.AdlFpStpSpecPrepares.Where(x => x.ProjectNo == data.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.AdlFpStpSpecPrepares
                                            where a.ProjectNo == data.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.AdlFpStpSpecPrepares.Where(x => x.ProjectNo == data.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empId;

                        var specCount = (from a in db.AdlFpStpSpecPrepares
                                         where a.ProjectNo == data.ProjectNo && a.MethodType == "SPEC"
                                         && a.EndDate != null
                                         select a.ProjectNo).Count();

                        var stpCount = (from a in db.AdlFpStpSpecPrepares
                                        where a.ProjectNo == data.ProjectNo && a.MethodType == "STP"
                                        && a.EndDate != null
                                        select a.ProjectNo).Count();

                        if (specCount > 0 && stpCount > 0)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Inomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, minDate, mDate, _status, enteredBy, data.StpSpecID);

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

        public object SearchData()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.AdlFpStpSpecPrepares
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.StartDate,
                                a.EndDate,
                                a.MethodType,
                                a.Remarks,
                                a.MethodDevelopBy,
                                a.StpSpecID
                            }).ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public string GetDuplicateMethod(string projectNo, string methodType)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int slno = (from a in db.AdlFpStpSpecPrepares
                            where a.ProjectNo == projectNo
                               && a.MethodType == methodType
                            select a.ProjectNo).Count();

                string countMethodType = slno.ToString();
                return countMethodType;
            }
        }
    }
}