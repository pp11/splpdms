using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class QtppDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
       
        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var allProjectList = (from pa in db.VW_ProductInfo
                                      join p in db.FDItemAnalysis on pa.ProjectNo equals p.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from a in db.FDQtpps select a.ProjectNo).Contains(pa.ProjectNo)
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
                                      }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertQtpp(FDQtpp fDQtpp, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";
            if (fDQtpp != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDQtpp.PreparedBy = empId;
                        obj.FDQtpps.Add(fDQtpp);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = fDQtpp.FDQtppID.ToString();

                        //adlRmGapAnalysi.AdlGapAnalysisID = Convert.ToInt32(MaxID);

                        _adt.InsertAudit("frmQtpp", "FDQtpp", IUMode, fDQtpp.ProjectNo, fDQtpp.FDQtppID);

                        string status;
                        if (fDQtpp.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        var enteredBy = empId;
                        _adt.InsertActivityStatus(fDQtpp.ProjectNo, "", formName, deptName, fDQtpp.StartDate, fDQtpp.EndDate, status, enteredBy, fDQtpp.FDQtppID);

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

        public bool UpdateQtpp(FDQtpp fDQtpp, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "U";
            if (fDQtpp != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.FDQtpps.Attach(fDQtpp);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        fDQtpp.PreparedBy = empId;
                        var entry = db.Entry(fDQtpp);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;

                        MaxID = fDQtpp.FDQtppID.ToString();

                        _adt.InsertAudit("frmQtpp", "FDQtpp", IUMode, fDQtpp.ProjectNo, fDQtpp.FDQtppID);

                        string status;
                        if (fDQtpp.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        var enteredBy = empId;
                        _adt.InsertActivityStatus(fDQtpp.ProjectNo, "", formName, deptName, fDQtpp.StartDate, fDQtpp.EndDate, status, enteredBy, fDQtpp.FDQtppID);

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

        public object GetQtppList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var qtppList = (from a in db.FDQtpps
                                join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                where r.EmployeeID == empId
                                orderby a.ProjectNo descending
                                select new
                                {
                                    a.FDQtppID,
                                    a.ProjectNo,
                                    b.GenericStrength,
                                    b.DosageForm,
                                    b.DosageName,
                                    b.TherapeuticName,
                                    b.Department,
                                    a.StartDate,
                                    a.EndDate,
                                    a.Remarks
                                }).ToList().OrderByDescending(x => x.ProjectNo);
                return qtppList;
            }
        }
    }
}