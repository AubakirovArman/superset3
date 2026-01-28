from superset.app import create_app
app = create_app()

with app.app_context():
    from superset import db
    from superset.models.core import Database
    
    print("Checking databases for file upload permissions...")
    databases = db.session.query(Database).all()
    
    for database in databases:
        print(f"Checking database: {database.database_name}")
        if not database.allow_file_upload:
            database.allow_file_upload = True
            print(f"  - Enabled allow_file_upload")
        
        # Determine if allow_csv_upload is available (deprecated in some versions but might exist)
        if hasattr(database, 'allow_csv_upload') and not database.allow_csv_upload:
            database.allow_csv_upload = True
            print(f"  - Enabled allow_csv_upload")

        # Usually required for uploads to create tables
        if not database.allow_ctas:
            database.allow_ctas = True
            print(f"  - Enabled allow_ctas")
            
        if not database.allow_cvas:
            database.allow_cvas = True
            print(f"  - Enabled allow_cvas")
            
    try:
        db.session.commit()
        print("Successfully updated database permissions.")
    except Exception as e:
        print(f"Error commiting changes: {e}")
        db.session.rollback()
