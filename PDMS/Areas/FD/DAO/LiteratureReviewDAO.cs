using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class LiteratureReviewDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var list = (from a in db.FDInformProjectItemMsts
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.FDLiteratureReviews select x.ProjectNo).Contains(a.ProjectNo)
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

        public bool InsertData(FDLiteratureReview data, string formName, string deptName)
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
                        data.ReviewedBy = empID;
                        obj.FDLiteratureReviews.Add(data);
                        obj.SaveChanges();
                        MaxID = data.LiteratureReviewID.ToString();
                        isTrue = true;
                        _adt.InsertAudit("frmLiteratureReview", "FDLiteratureReview", IUMode, data.ProjectNo, data.LiteratureReviewID);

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

                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, enteredBy, data.LiteratureReviewID);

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

        public bool UpdateData(FDLiteratureReview data, string formName, string deptName)
        {
            string empID = HttpContext.Current.Session["empID"].ToString();
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        data.ReviewedBy = empID;
                        db.FDLiteratureReviews.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.ReviewedBy).IsModified = false;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        MaxID = data.LiteratureReviewID.ToString();
                        isTrue = true;

                        _adt.InsertAudit("frmLiteratureReview", "FDLiteratureReview", IUMode, data.ProjectNo, data.LiteratureReviewID);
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
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, enteredBy, data.LiteratureReviewID);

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

                var list = (from a in db.FDLiteratureReviews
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
                                a.ReviewedBy,
                                a.LiteratureReviewID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}