variable "aws_region" { default = "us-east-1" }
variable "cluster_name" { default = "devops-advanced-eks" }
variable "vpc_cidr" { default = "10.0.0.0/16" }

# Optional: change instance type/size
variable "node_instance_type" { default = "t3.medium" }
