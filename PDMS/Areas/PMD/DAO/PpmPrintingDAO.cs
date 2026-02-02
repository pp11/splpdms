using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.PMD.DAO
{
    public class PpmPrintingDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string status = "";

        public object GetProjectList()
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

            using (PDMSEntities db = new PDMSEntities())
            {
                var AllProjectList = (from pa in db.VW_ProductInfo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where (from a in db.PMDPpmPrepareAndApprovals select a.ProjectNo).Contains(pa.ProjectNo)
                                      && !(from a in db.PMDPpmPrintings select a.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      orderby pa.ProjectNo descending
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pa.ApprovalDate,
                                          pa.GenericStrength,
                                          pa.DosageForm,
                                          pa.DosageName,
                                          pa.TherapeuticName
                                      }).ToList().OrderByDescending(x => x.ProjectNo);
                return AllProjectList;
            }
        }

        public bool InsertPpmPrinting(PMDPpmPrinting pMDPpmPrinting, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            bool isTrue = false;
            IUMode = "I";
            MaxCode = "";

            if (pMDPpmPrinting != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        obj.PMDPpmPrintings.Add(pMDPpmPrinting);
                        obj.SaveChanges();
                        isTrue = true;

                        MaxID = pMDPpmPrinting.PpmPrintingID.ToString();

                        _adt.InsertAudit("frmPpmPrinting", "PpmPrinting", IUMode, pMDPpmPrinting.ProjectNo, pMDPpmPrinting.PpmPrintingID);

                        if (pMDPpmPrinting.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Inomplete";
                        }

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDPpmPrinting.ProjectNo, "", formName, deptName, pMDPpmPrinting.StartDate, pMDPpmPrinting.EndDate, status, enteredBy, pMDPpmPrinting.PpmPrintingID);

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

        public bool UpdatePpmPrinting(PMDPpmPrinting pMDPpmPrinting, string formName, string deptName)
        {
            int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            bool isTrue = false;
            IUMode = "U";
            if (pMDPpmPrinting != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.PMDPpmPrintings.Attach(pMDPpmPrinting);
                        var entry = db.Entry(pMDPpmPrinting);
                        entry.State = EntityState.Modified;
                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.StartDate).IsModified = true;
                        entry.Property(e => e.EndDate).IsModified = true;

                        db.SaveChanges();
                        isTrue = true;
                        MaxID = pMDPpmPrinting.PpmPrintingID.ToString();

                        _adt.InsertAudit("frmPpmPrinting", "PpmPrinting", IUMode, pMDPpmPrinting.ProjectNo, pMDPpmPrinting.PpmPrintingID);

                        if (pMDPpmPrinting.EndDate != null)
                        {
                            status = "Complete";
                        }
                        else
                        {
                            status = "Inomplete";
                        }

                        var enteredBy = empId.ToString();
                        _adt.InsertActivityStatus(pMDPpmPrinting.ProjectNo, "", formName, deptName, pMDPpmPrinting.StartDate, pMDPpmPrinting.EndDate, status, enteredBy, pMDPpmPrinting.PpmPrintingID);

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

        public object GetPpmPrintingList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());

                var PpmPrintingList = (from a in db.PMDPpmPrintings
                                       join b in db.VW_ProductInfo on a.ProjectNo equals b.ProjectNo
                                       join r in db.EmpProjectMappings on a.ProjectNo equals r.ProjectNo
                                       where r.EmployeeID == empId
                                       orderby a.ProjectNo descending
                                       select new
                                       {
                                           a.PpmPrintingID,
                                           a.ProjectNo,
                                           b.GenericStrength,
                                           b.DosageName,
                                           b.TherapeuticName,
                                           a.StartDate,
                                           a.EndDate,
                                           a.Remarks
                                       }
                ).ToList().OrderByDescending(x => x.ProjectNo);
                return PpmPrintingList;
            }
        }
    }
}