from flask import Flask
from flask import jsonify
from flask import request
#from flask import Marshmallow
from flask_sqlalchemy import SQLAlchemy
import datetime
from flask_cors import CORS
from flask_marshmallow import Marshmallow
from marshmallow_sqlalchemy import SQLAlchemyAutoSchema

app=Flask(__name__)
CORS(app)

 
     #Database configuration #
     

app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql+pymysql://root:Singh%40123@localhost/notebook'

app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db=SQLAlchemy(app)
ma = Marshmallow(app)
        
                    # contains aritcle table inside mysql and column name //

class Articles(db.Model):
    id=db.Column(db.Integer,primary_key=True)
    title=db.Column(db.String(100))
    body=db.Column(db.Text())
    date=db.Column(db.DateTime,default=datetime.datetime.now)
    
    def __init__(self,title,body):
        self.title=title
        self.body=body
          
          #Schema
          
class ArticleSchema(SQLAlchemyAutoSchema):
    
    class Meta:
         model = Articles
         load_instance = True
#         fields=('id','title','body','date')
        
article_schema = ArticleSchema()
articles_schema = ArticleSchema(many=True)

            #Routes
         
          #Get any articles or data
          
@app.route('/get', methods=['GET'])
def get_articles():
    all_articles = Articles.query.all()
    results = articles_schema.dump(all_articles)
    return jsonify(results)

    #Post Datails using id #
 

@app.route('/get/<int:id>', methods=['GET'])
def get_article_by_id(id):
    article = Articles.query.get_or_404(id)
    return jsonify(article_schema.dump(article))


 
   # Update any details using id#

@app.route('/update/<int:id>', methods=['PUT'])
def update_article(id):
    article = Articles.query.get(id)
    if article:
        title = request.json['title']
        body = request.json['body']
        article.title = title
        article.body = body
        db.session.commit()
        return jsonify(article_schema.dump(article))
    else:
        return jsonify({"error": "Article not found"}), 404


  #Delete any articles  using id
    
@app.route('/delete/<int:id>', methods=['DELETE'])
def delete_article(id):
    article = Articles.query.get(id)
    if article:
        db.session.delete(article)
        db.session.commit()
        return jsonify(article_schema.dump(article))
    else:
        return jsonify({"error": "Article not found"}), 404



        #add articles  without id
  
@app.route('/add',methods=['POST'])
def add_article():
    title=request.json['title']
    body=request.json['body']
    
    articles=Articles(title,body)
    db.session.add(articles)
    db.session.commit()
    return jsonify(article_schema.dump(articles))  


#    main method


if __name__=='__main__':
    app.run(debug=True)

    