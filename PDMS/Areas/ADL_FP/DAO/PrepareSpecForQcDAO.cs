using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.ADL_FP.DAO
{
    public class PrepareSpecForQcDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from a in db.AdlFpMethodTransfers
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.AdlFpQcSpecPrepares select x.ProjectNo).Contains(a.ProjectNo)
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department
                            }).Distinct().ToList();

                return list;
            }
        }

        public bool InsertData(AdlFpQcSpecPrepare data, string formName, string deptName)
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
                        obj.AdlFpQcSpecPrepares.Add(data);
                        obj.SaveChanges();

                        MaxID = data.QcSpecPrepareID.ToString();

                        _adt.InsertAudit("frmPrepareSpecForQc", "PrepareSpecForQc", IUMode, data.ProjectNo, data.QcSpecPrepareID);

                        if (data.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }
                        var enteredBy = empId;

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, _status, enteredBy, data.QcSpecPrepareID);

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

        public bool UpdateData(AdlFpQcSpecPrepare data, string formName, string deptName)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.AdlFpQcSpecPrepares.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        MaxID = data.QcSpecPrepareID.ToString();

                        _adt.InsertAudit("frmPrepareSpecForQc", "PrepareSpecForQc", IUMode, data.ProjectNo, data.QcSpecPrepareID);

                        if (data.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }
                        var enteredBy = empId;

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, _status, enteredBy, data.QcSpecPrepareID);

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

                var list = (from a in db.AdlFpQcSpecPrepares
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.Status,
                                a.StartDate,
                                a.EndDate,
                                a.Remarks,
                                a.PreparedBy,
                                a.QcSpecPrepareID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }
    }
}