using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.FD.DAO
{
    public class PrototypeTrialDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();

        public object GetProjectList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var list = (from a in db.FDItemAnalysis
                            join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                            join c in db.EmpProjectMappings on a.ProjectNo equals c.ProjectNo
                            where c.EmployeeID == empId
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

        public bool InserData(FDPrototypeTrial data, string formName, string deptName)
        {
            bool isTrue = false;
            IUMode = "I";

            string empID = HttpContext.Current.Session["empID"].ToString();

            if (data != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    int trialNo = (from a in obj.FDPrototypeTrials
                                   where a.ProjectNo == data.ProjectNo
                                   select a.ProjectNo).Count();

                    data.PrototypeSlNo = (trialNo + 1);

                    try
                    {
                        data.TrialBy = empID;
                        obj.FDPrototypeTrials.Add(data);
                        obj.SaveChanges();
                        isTrue = true;
                        MaxCode = data.PrototypeSlNo.ToString();
                        MaxID = data.FDPrototypeTrialID.ToString();
                        _adt.InsertAudit("frmPrototypeTrial", "PrototypeTrial", IUMode, data.ProjectNo, data.FDPrototypeTrialID);

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empID, data.FDPrototypeTrialID);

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

        public bool UpdateData(FDPrototypeTrial data, string formName, string deptName)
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
                        data.TrialBy = empID;
                        db.FDPrototypeTrials.Attach(data);
                        var entry = db.Entry(data);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.BatchNo).IsModified = true;
                        entry.Property(e => e.BatchSize).IsModified = true;
                        entry.Property(e => e.Status).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;
                        entry.Property(e => e.Remarks).IsModified = true;
                        db.SaveChanges();
                        MaxCode = data.PrototypeSlNo.ToString();
                        MaxID = data.FDPrototypeTrialID.ToString();
                        isTrue = true;
                        _adt.InsertAudit("frmPrototypeTrial", "PrototypeTrial", IUMode, data.ProjectNo, data.FDPrototypeTrialID);

                        var status = "";

                        if (data.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Incomplete";
                        }
                        _adt.InsertActivityStatus(data.ProjectNo, "", formName, deptName, data.StartDate, data.EndDate, status, empID, data.FDPrototypeTrialID);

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
                var list = (from a in db.FDPrototypeTrials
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
                                a.Remarks,
                                a.Status,
                                a.TrialBy,
                                a.FDPrototypeTrialID,
                                a.PrototypeSlNo,
                                a.BatchNo,
                                a.BatchSize
                            }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);

                return list;
            }
        }
    }
}