using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.RA_FACTORY.DAO
{
    public class ForwardAnnexureDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.ReviewAnnexures
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.ForwardAnnexures select x.ProjectNo).Contains(a.ProjectNo)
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

        public bool InserData(ForwardAnnexure data, string formName, string deptName)
        {
            IUMode = "I";

            string empId = HttpContext.Current.Session["empID"].ToString();
            string depId = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.ForwardedBy = empId;
                        data.DepartmentCode = depId;
                        obj.ForwardAnnexures.Add(data);
                        obj.SaveChanges();
                        MaxID = data.ForwardAnnexureID.ToString();
                        _adt.InsertAudit("frmForwardAnnexure", "ForwardAnnexure", IUMode, data.ProjectNo, data.ForwardAnnexureID);

                        var enteredBy = empId;

                        if (data.ForwardDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.ForwardDate, data.ForwardDate, _status, enteredBy, data.ForwardAnnexureID);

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

        public bool UpdateData(ForwardAnnexure data, string formName, string deptName)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.ForwardAnnexures.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ForwardDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();

                        _adt.InsertAudit("frmForwardAnnexure", "ForwardAnnexure", IUMode, data.ProjectNo, data.ForwardAnnexureID);

                        var enteredBy = empId;

                        if (data.ForwardDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.ForwardDate, data.ForwardDate, _status, enteredBy, data.ForwardAnnexureID);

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

                var list = (from a in db.ForwardAnnexures
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.ForwardDate,
                                a.ForwardedBy,
                                a.DepartmentCode,
                                a.Remarks,
                                a.ForwardAnnexureID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }
    }
}