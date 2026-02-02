using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Globalization;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class LaunchingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from a in db.VW_ProductInfo
                            //join b in db.ProductionClearances on a.ProjectNo equals b.ProjectNo
                            //join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            //where !(from x in db.ProductLaunchings select x.ProjectNo).Contains(a.ProjectNo)
                            //&& c.EmployeeID == empId

                            select new
                            {
                                a.ProjectNo,
                                a.GenericStrength,
                                a.DosageName,
                                a.TherapeuticName
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public bool InsertData(ProductLaunching data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            string empID = HttpContext.Current.Session["empID"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.ProductLaunchings.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.LaunchingID.ToString();
                        _adt.InsertAudit("frmLaunching", "Launching", IUMode, data.ProjectNo, data.LaunchingID);
                        var enteredBy = empID;
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.LaunchingDate, data.LaunchingDate, "Complete", enteredBy, data.LaunchingID);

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

        public bool UpdateData(ProductLaunching data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            string empID = HttpContext.Current.Session["empID"].ToString();
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.ProductLaunchings.Attach(data);
                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.PresenationYear).IsModified = true;
                        entry.Property(e => e.PresentationMonth).IsModified = true;
                        entry.Property(e => e.LaunchingDate).IsModified = true;
                        entry.Property(e => e.CircularDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmLaunching", "Launching", IUMode, data.ProjectNo, data.LaunchingID);

                        var enteredBy = empID;
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.LaunchingDate, data.LaunchingDate, "Complete", enteredBy, data.LaunchingID);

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
                var list = (from a in db.ProductLaunchings
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.TherapeuticName,
                                a.PresenationYear,
                                a.PresentationMonth,
                                a.CircularDate,
                                a.LaunchingDate,
                                a.Remarks,
                                a.LaunchingID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }

        public object DateWiseLauncingProductDetails(string FromDate, string ToDate, string Department)
        {
            DateTime fromDate = DateTime.ParseExact(FromDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            DateTime toDate = DateTime.ParseExact(ToDate, "d/M/yyyy", CultureInfo.InvariantCulture);
            toDate = toDate.AddHours(23).AddMinutes(59).AddSeconds(59);
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_DateWiseLncingPrdctDtl
                             join e in db.EmpProjectMappings on vr.ProjectNo equals e.ProjectNo
                             where (vr.LaunchingDate >= fromDate && vr.LaunchingDate <= toDate
                             && e.EmployeeID == empId)
                             select new
                             {
                                 vr.LaunchingID,
                                 vr.ProjectNo,
                                 vr.PresentationMonth,
                                 vr.PresenationYear,
                                 vr.CircularDate,
                                 vr.LaunchingDate,
                                 vr.Remarks,
                                 vr.GenericStrength,
                                 vr.TherapeuticName,
                                 vr.DosageName,
                                 vr.CompanyName,
                                 vr.CompUnitName
                             }).Distinct().ToList().OrderBy(x => x.ProjectNo);
                return pList;
            }
        }

        public object PendingProLaunchForReport()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var pList = (from vr in db.VW_RPT_PendingProLaunch
                                 //where vr.ProjectNo == projNo
                             select new
                             {
                                 vr.ProjectNo,
                                 vr.GenericStrength,
                                 vr.DosageName,
                                 vr.TherapeuticName,
                                 vr.CompanyName,
                                 vr.Department,
                                 vr.CompUnitName
                                 //vr.QAControlNo,
                                 //vr.ItemName,
                                 //vr.ItemTypeName,
                                 //vr.AnalysisDuration,
                                 //vr.QAShareDate,
                                 //vr.ResultShareDate,
                                 //vr.ApprovalStatus,
                                 //vr.CheckedStatus,
                                 //vr.QAResult
                             }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return pList;
            }
        }
    }
}