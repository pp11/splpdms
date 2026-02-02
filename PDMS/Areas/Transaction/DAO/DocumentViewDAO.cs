using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.IO;
using PDMS.Models;

namespace PDMS.Areas.Transaction.DAO
{
    public class DocumentViewDAO
    {
        private readonly PDMSSecurityEntities _db = new PDMSSecurityEntities();
        public object GetFormList()
        {
           int empId = Convert.ToInt32(HttpContext.Current.Session["empID"].ToString());
            var formList = (from a in _db.RLConfs
                          join b in _db.RLs on a.RL_ID equals b.ID
                          join c in _db.MNConfs on a.RL_ID equals c.RL_ID
                          join m in _db.SecMHs on c.MH_ID equals m.ID
                          join e in _db.SecSMs on c.SM_ID equals e.ID
                          where a.Emp_ID == empId &&  e.ID == c.SM_ID
                         
                          select new
                          {
                              e.Nm,
                              MenuHead=m.Nm,
                              e.ID,
                              e.Seq,
                              e.Url
                          }).ToList().OrderBy(x=>x.Nm);
            return formList;
        }
        public object GetApprovedProposalList()
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var allProjectList = (from p in db.VW_ProductInfo
                                      //join r in db.EmpProjectMappings on p.ProjectNo equals r.ProjectNo
                                      //where r.EmployeeID == empId
                                      select new
                                      {
                                          p.ProjectNo,
                                          p.ApprovalDate,
                                          p.GenericStrength,
                                          p.DosageForm,
                                          p.DosageName,
                                          p.Department,
                                          p.TherapeuticName
                                      }).Distinct().ToList().OrderByDescending(x => x.ProjectNo);
                return allProjectList;
            }
        }
        public object GetDocInfo(string prNo,  string formName)
        {
            using (PDMSEntities db = new PDMSEntities())
            {
                var x = (from y in db.DocUpInfoes
                         join e in db.EmployeeInfoes on y.UploadedBy equals e.EmployeeID
                         where y.PrNo == prNo &&  y.FormName == formName
                         select new
                         { y.ID,
                         y.PrNo,
                         y.DocName,
                         UploadedBy=e.EmployeeName,
                         y.UploadedDate,
                         y.FilePath,
                         y.FileName}
                         ).ToList();
                return x;
            }
        }
    }
}