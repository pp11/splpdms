using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PdrPrepareDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from c in db.ReviewAnnexures select c.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName,
                                          pa.Department
                                      }).ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertPdrPrepare(FDPdrPrepare fDPdrPrepare, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (fDPdrPrepare != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDPdrPrepare.PreparedBy = empID;
                        obj.FDPdrPrepares.Add(fDPdrPrepare);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxID = fDPdrPrepare.PdrPrepareID.ToString();
                        _adt.InsertAudit("frmPdrPrepare", "FDPdrPrepare", IUMode, fDPdrPrepare.ProjectNo, fDPdrPrepare.PdrPrepareID);

                        var minDate = obj.FDPdrPrepares.Where(x => x.ProjectNo == fDPdrPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in obj.FDPdrPrepares
                                            where a.ProjectNo == fDPdrPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = obj.FDPdrPrepares.Where(x => x.ProjectNo == fDPdrPrepare.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;
                        string status = "";

                        var beforePVCount = (from a in obj.FDPdrPrepares
                                             where a.ProjectNo == fDPdrPrepare.ProjectNo
                                             && a.EndDate != null && a.Type == "Before PV Batch"
                                             select a.ProjectNo).Count();

                        var afterPVCount = (from a in obj.FDPdrPrepares
                                            where a.ProjectNo == fDPdrPrepare.ProjectNo
                                            && a.EndDate != null && a.Type == "After PV Batch"
                                            select a.ProjectNo).Count();

                        if (beforePVCount > 0 && afterPVCount > 0)
                        {
                            status = "Complete";
                        }
                        else if (beforePVCount > 0 && afterPVCount == 0)
                        {
                            status = "Before PV Technical Data Complete";
                        }
                        else if (afterPVCount > 0 && beforePVCount == 0)
                        {
                            status = "After PV Technical Data Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(fDPdrPrepare.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, fDPdrPrepare.PdrPrepareID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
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

        public bool UpdatePdrPrepare(FDPdrPrepare fDPdrPrepare, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (fDPdrPrepare != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDPdrPrepares.Attach(fDPdrPrepare);
                        string empID = HttpContext.Current.Session["empID"].ToString();
                        fDPdrPrepare.PreparedBy = empID;
                        var entry = db.Entry(fDPdrPrepare);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDPdrPrepare.PdrPrepareID.ToString();

                        _adt.InsertAudit("frmPdrPrepare", "FDPdrPrepare", IUMode, fDPdrPrepare.ProjectNo, fDPdrPrepare.PdrPrepareID);

                        var minDate = db.FDPdrPrepares.Where(x => x.ProjectNo == fDPdrPrepare.ProjectNo).Min(s => s.StartDate);

                        var endDateCount = (from a in db.FDPdrPrepares
                                            where a.ProjectNo == fDPdrPrepare.ProjectNo
                                            && a.EndDate != null
                                            select a.ProjectNo).Count();

                        DateTime? mDate;
                        if (endDateCount > 0)
                        {
                            mDate = db.FDPdrPrepares.Where(x => x.ProjectNo == fDPdrPrepare.ProjectNo).Max(s => s.EndDate);
                        }
                        else
                        {
                            mDate = null;
                        }
                        var enteredBy = empID;
                        string status = "";

                        var beforePVCount = (from a in db.FDPdrPrepares
                                             where a.ProjectNo == fDPdrPrepare.ProjectNo
                                             && a.EndDate != null && a.Type == "Before PV Batch"
                                             select a.ProjectNo).Count();

                        var afterPVCount = (from a in db.FDPdrPrepares
                                            where a.ProjectNo == fDPdrPrepare.ProjectNo
                                            && a.EndDate != null && a.Type == "After PV Batch"
                                            select a.ProjectNo).Count();

                        if (beforePVCount > 0 && afterPVCount > 0)
                        {
                            status = "Complete";
                        }
                        else if (beforePVCount > 0 && afterPVCount == 0)
                        {
                            status = "Before PV Technical Data Complete";
                        }
                        else if (afterPVCount > 0 && beforePVCount == 0)
                        {
                            status = "After PV Technical Data Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(fDPdrPrepare.ProjectNo, "", formName, deptName, minDate, mDate, status, enteredBy, fDPdrPrepare.PdrPrepareID);

                        return isTrue;
                    }
                    catch (Exception ex)
                    {
                        // the exception alone won't tell you why it failed...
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

        public object GetPdrPrepareList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var pdrPrepareList = (from a in db.FDPdrPrepares
                                      join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                      join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                      where r.EmployeeID == empId
                                      orderby a.ProjectNo descending
                                      select new
                                      {
                                          a.PdrPrepareID,
                                          a.ProjectNo,
                                          b.GenericStrength,
                                          b.DosageForm,
                                          b.DosageName,
                                          b.Department,
                                          b.TherapeuticName,
                                          a.Type,
                                          a.StartDate,
                                          a.EndDate,
                                          a.Remarks
                                      }).ToList().OrderByDescending(x => x.ProjectNo);
                return pdrPrepareList;
            }
        }

        public string GetDuplicatePdr(string projectNo, string pdrType)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int slno = (from a in db.FDPdrPrepares
                            where a.ProjectNo == projectNo
                            && a.Type == pdrType
                            select a.ProjectNo).Count();

                string countPdrType = slno.ToString();
                return countPdrType;
            }
        }
    }
}