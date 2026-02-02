using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace PDMS.Areas.IMD
{
    public class IMDAreaRegistration : AreaRegistration
    {
        public override string AreaName
        {
            get
            {
                return "IMD";
            }
        }

        public override void RegisterArea(AreaRegistrationContext context)
        {
            context.MapRoute(
                "IMD_default",
                "IMD/{controller}/{action}/{id}",
                new { action = "Index", id = UrlParameter.Optional }
            );
        }
    }
}