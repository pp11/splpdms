using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class ReviewAnnexureDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var list = (from a in db.PrepareAnnexures
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where !(from x in db.ReviewAnnexures select x.ProjectNo).Contains(a.ProjectNo)
                            && c.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department
                            }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);

                return list;
            }
        }

        public bool InserData(ReviewAnnexure data)
        {
            bool isTrue = false;
            IUMode = "I";

            string empID = HttpContext.Current.Session["empID"].ToString();
            string depID = HttpContext.Current.Session["DepartmentCode"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        data.ReviewdBy = empID;
                        data.DepartmentCode = depID;
                        obj.ReviewAnnexures.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = data.ReviewAnnexureID.ToString();
                        _adt.InsertAudit("frmReviewAnnexure", "ReviewAnnexure", IUMode, data.ProjectNo, data.ReviewAnnexureID);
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

        public bool UpdateData(ReviewAnnexure data)
        {
            bool isTrue = false;
            IUMode = "U";
            if (data != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.ReviewAnnexures.Attach(data);

                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.ReviewDate).IsModified = true;
                        entry.Property(e => e.ShareDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        _adt.InsertAudit("frmReviewAnnexure", "ReviewAnnexure", IUMode, data.ProjectNo, data.ReviewAnnexureID);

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
                var list = (from a in db.ReviewAnnexures
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join e in db.EmpProjectMappings on a.ProjectNo equals e.ProjectNo
                            where e.EmployeeID == empId
                            select new
                            {
                                a.ProjectNo,
                                b.GenericStrength,
                                b.DosageName,
                                b.Department,
                                a.ReviewDate,
                                a.ShareDate,
                                a.ReviewdBy,
                                a.DepartmentCode,
                                a.Remarks,
                                a.ReviewAnnexureID
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}