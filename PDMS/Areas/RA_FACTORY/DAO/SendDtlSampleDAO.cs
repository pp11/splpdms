using PDMS.Common;
using PDMS.Models;
using System;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace PDMS.Areas.RA_FACTORY.DAO
{
    public class SendDtlSampleDAO : ReturnData
    {
        private readonly AuditTrailLogger _adt = new AuditTrailLogger();
        private string _status = "";

        public object GetProjectList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
                var allProjectList = (from pa in db.FDSendDtlSampleToRAFs
                                      join pm in db.VW_ProductInfo on pa.ProjectNo equals pm.ProjectNo
                                      join r in db.EmpProjectMappings on pa.ProjectNo equals r.ProjectNo
                                      where !(from a in db.RAFSendDtlSampleToPMDs select a.ProjectNo).Contains(pa.ProjectNo)
                                      && r.EmployeeID == empId
                                      select new
                                      {
                                          pa.ProjectNo,
                                          pm.ApprovalDate,
                                          pm.GenericStrength,
                                          pm.DosageForm,
                                          pm.DosageName,
                                          pm.TherapeuticName,
                                          pm.Department
                                      }).Distinct().ToList().OrderByDescending(x=>x.ProjectNo);
                return allProjectList;
            }
        }

        public bool InsertSendDtlSample(RAFSendDtlSampleToPMD rAfSendDtlSampleToPmd, string formName, string deptName)
        {
            IUMode = "I";
            MaxCode = "";

            if (rAfSendDtlSampleToPmd != null)
            {
                using (PDMSEntities obj = new PDMSEntities())
                {
                    try
                    {
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        rAfSendDtlSampleToPmd.SendBy = empId;
                        obj.RAFSendDtlSampleToPMDs.Add(rAfSendDtlSampleToPmd);
                        obj.SaveChanges();
                        MaxID = rAfSendDtlSampleToPmd.SampleSendID.ToString();

                        _adt.InsertAudit("frmSendDtlSample", "RAFSendDtlSampleToPMD", IUMode, rAfSendDtlSampleToPmd.ProjectNo, rAfSendDtlSampleToPmd.SampleSendID);

                        var enteredBy = empId;
                        if (rAfSendDtlSampleToPmd.SendDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(rAfSendDtlSampleToPmd.ProjectNo, "", formName, deptName, rAfSendDtlSampleToPmd.SendDate, rAfSendDtlSampleToPmd.SendDate, _status, enteredBy, rAfSendDtlSampleToPmd.SampleSendID);

                        return true;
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
            return false;
        }

        public bool UpdateSendDtlSample(RAFSendDtlSampleToPMD rAfSendDtlSampleToPmd, string formName, string deptName)
        {
            IUMode = "U";
            if (rAfSendDtlSampleToPmd != null)
            {
                using (PDMSEntities db = new PDMSEntities())
                {
                    try
                    {
                        db.RAFSendDtlSampleToPMDs.Attach(rAfSendDtlSampleToPmd);
                        string empId = HttpContext.Current.Session["empID"].ToString();
                        rAfSendDtlSampleToPmd.SendBy = empId;
                        var entry = db.Entry(rAfSendDtlSampleToPmd);
                        entry.State = EntityState.Modified;

                        entry.Property(e => e.Remarks).IsModified = true;
                        entry.Property(e => e.SendDate).IsModified = true;
                        entry.Property(e => e.SampleReceiveFD).IsModified = true;
                        entry.Property(e => e.ReportReceiveADL).IsModified = true;

                        db.SaveChanges();

                        MaxID = rAfSendDtlSampleToPmd.SampleSendID.ToString();

                        _adt.InsertAudit("frmSendDtlSample", "RAFSendDtlSampleToPMD", IUMode, rAfSendDtlSampleToPmd.ProjectNo, rAfSendDtlSampleToPmd.SampleSendID);

                        var enteredBy = empId;
                        DateTime enteredate = DateTime.Now;
                        if (rAfSendDtlSampleToPmd.SendDate != null)
                        {
                            _status = "Complete";
                        }
                        else
                        {
                            _status = "Incomplete";
                        }

                        _adt.InsertActivityStatus(rAfSendDtlSampleToPmd.ProjectNo, "", formName, deptName, rAfSendDtlSampleToPmd.SendDate, rAfSendDtlSampleToPmd.SendDate, _status, enteredBy, rAfSendDtlSampleToPmd.SampleSendID);

                        return true;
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
            return false;
        }

        public object GetSendDtlSampleList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var sendDtlSampleList = (from a in db.RAFSendDtlSampleToPMDs
                                         join b in db.ProjectApprovalMsts on a.ProjectNo equals b.ProjectNo
                                         join c in db.ProposalMsts on b.ProposalNo equals c.ProposalNo
                                         join d in db.DosageFormInfoes on c.DosageForm equals d.DosageCode
                                         join t in db.TherapeuticInfoes on c.TherapeuticClass equals t.TherapeuticCode

                                         select new
                                         {
                                             a.SampleSendID,
                                             a.ProjectNo,
                                             c.GenericStrength,
                                             c.DosageForm,
                                             d.DosageName,
                                             t.TherapeuticName,
                                             a.SendDate,
                                             a.SampleReceiveFD,
                                             a.ReportReceiveADL,
                                             a.Remarks
                                         }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return sendDtlSampleList;
            }
        }
    }
}