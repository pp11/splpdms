using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.RA_FACTORY.DAO
{
    public class PrepareAnnexureDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.FDSendDocToRAFs
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.PrepareAnnexures select x.ProjectNo).Contains(a.ProjectNo)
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

        public bool InserData(PrepareAnnexure data, string formName, string deptName)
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
                        data.PreparedBy = empId;
                        data.DepartmentCode = depId;
                        obj.PrepareAnnexures.Add(data);
                        obj.SaveChanges();
                        MaxID = data.PrepareAnnexureID.ToString();
                        _adt.InsertAudit("frmPrepareAnnexure", "PrepareAnnexure", IUMode, data.ProjectNo, data.PrepareAnnexureID);

                        var enteredBy = empId;
                        if (data.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, _status, enteredBy, data.PrepareAnnexureID);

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

        public bool UpdateData(PrepareAnnexure data, string formName, string deptName)
        {
            string empId = HttpContext.Current.Session["empID"].ToString();
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PrepareAnnexures.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.FDDate).IsModified = true;
                        entry.Property(e => e.ADLDate).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.ShareDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();

                        _adt.InsertAudit("frmPrepareAnnexure", "PrepareAnnexure", IUMode, "", data.PrepareAnnexureID);
                        var enteredBy = empId;
                        if (data.EndDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, _status, enteredBy, data.PrepareAnnexureID);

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

                var list = (from a in db.PrepareAnnexures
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
                                a.ShareDate,
                                a.PreparedBy,
                                a.DepartmentCode,
                                a.Remarks,
                                a.PrepareAnnexureID,
                                a.ADLDate,
                                a.FDDate
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return list;
            }
        }

        public object GetProjectForAnnexReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.PrepareAnnexures
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join u in db.ProjectApprovalMsts on b.ProjectNo equals u.ProjectNo
                            join cmp in db.CompanyInfoes on u.CompanyCode equals cmp.CompanyCode
                            join unt in db.CompUnitInfoes on u.CompUnitCode equals unt.CompUnitCode
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.TherapeuticName,
                                b.Department,
                                cmp.CompanyCode,
                                cmp.CompanyName,
                                unt.CompUnitCode,
                                unt.CompUnitName,
                                a.StartDate,
                                a.EndDate,
                                a.ShareDate,
                                a.PreparedBy,
                                a.DepartmentCode,
                                a.Remarks,
                                a.PrepareAnnexureID
                            }).ToList();
                return list;
            }
        }

        public object GetAnnexReportData(string projNo)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var list = db.VW_RPT_AnnexureApprovalStatus.Where(x => x.ProjectNo == projNo).ToList();
                return list;
            }
        }
    }
}